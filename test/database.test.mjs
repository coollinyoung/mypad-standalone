import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { Store, hash, randomId } from "../src/server/database.mjs";
import { validateBackup } from "../src/server/backup.mjs";
import {
  fixture,
  temporary,
  teacher,
  student,
  other,
  png,
  operation,
  post,
} from "./helpers.mjs";

test("SQLite commits survive reopen, failed transactions roll back", () => {
  const dir = temporary(),
    s = new Store(dir);
  s.setSetting("test", { name: "中文" });
  assert.throws(() =>
    s.transaction(() => {
      s.setSetting("test", "bad");
      throw Error("rollback");
    }),
  );
  s.close();
  const next = new Store(dir);
  assert.deepEqual(next.setting("test"), { name: "中文" });
  next.close();
});
test("post save is idempotent and denies non-author changes and student administration", (t) => {
  const { call, store } = fixture(t),
    p = post(call, student);
  assert.equal(call("submitPost", [p.input], student).id, p.id);
  assert.equal(store.board("").data.posts.length, 1);
  const edit = {
    ...p.input,
    postId: p.id,
    baseRevision: 1,
    title: "偷改",
    operationId: operation(),
  };
  assert.throws(
    () => call("updatePost", [edit], other),
    (e) => e.code === "FORBIDDEN",
  );
  for (const name of [
    "createBlankBoard",
    "deleteBoard",
    "restoreBoard",
    "setCoTeacher",
    "regenerateJoinCode",
    "setActivitySchedule",
    "manageStudentGroups",
  ])
    assert.throws(
      () => call(name, [{}], student),
      (e) => e.code === "FORBIDDEN",
    );
  assert.equal(store.board("").data.posts[0].title, p.input.title);
});
test("wrong join attempts are counted; no enrollment or content leak", (t) => {
  const { store, call } = fixture(t),
    outsider = { sub: "outsider", email: "x@example.test" };
  for (let i = 0; i < 10; i++)
    assert.equal(call("joinClass", ["wrong"], outsider).joinError, true);
  assert.throws(
    () => call("joinClass", [store.board("").meta.joinCode], outsider),
    (e) => e.code === "RATE_LIMIT",
  );
  assert.throws(
    () => call("getBoard", [], outsider),
    (e) => e.code === "JOIN_REQUIRED",
  );
});
test("100 MiB resumable attachment survives lost acknowledgment and reopen, exact SHA256", (t) => {
  const { call, store, directory } = fixture(t),
    bytes = Buffer.alloc(100 * 1024 * 1024, 0x51),
    id = operation();
  bytes[0] = 1;
  bytes[bytes.length - 1] = 255;
  const { createHash } = process.getBuiltinModule("node:crypto");
  const input = {
    id,
    name: "100MB.bin",
    mime: "application/octet-stream",
    size: bytes.length,
    md5: createHash("md5").update(bytes).digest("hex"),
  };
  assert.equal(call("beginAttachmentUpload", [input]).offset, 0);
  for (let offset = 0; offset < bytes.length; offset += 4 * 1024 * 1024) {
    const chunk = {
      id,
      offset,
      base64: bytes
        .subarray(offset, offset + 4 * 1024 * 1024)
        .toString("base64"),
    };
    const r = call("uploadAttachmentChunk", [chunk]);
    assert.equal(r.offset, offset + 4 * 1024 * 1024);
    if (offset === 0)
      assert.equal(call("uploadAttachmentChunk", [chunk]).offset, r.offset);
  }
  assert.equal(call("beginAttachmentUpload", [input]).done, true);
  const p = post(call, teacher, { attachmentIds: [id] });
  assert.equal(call("getAttachment", [p.id, id], student).chunked, true);
  const chunks = [];
  for (let offset = 0; offset < bytes.length; offset += 4 * 1024 * 1024)
    chunks.push(
      Buffer.from(
        call("getAttachmentChunk", [p.id, id, offset], student).base64,
        "base64",
      ),
    );
  assert.equal(hash(Buffer.concat(chunks)), hash(bytes));
  const reopened = new Store(directory);
  const asset = reopened.board("").data.assets[0];
  assert.equal(hash(reopened.readFile(asset.fileId)), hash(bytes));
  reopened.close();
  assert.throws(() => call("getAttachment", [p.id, id], { sub: "stranger" }));
});
test("copied board uses independent attachment/background files; delete/restore leaves source intact", (t) => {
  const { call, store } = fixture(t),
    a = call("uploadAttachment", [
      {
        id: operation(),
        name: "圖片.png",
        mime: "image/png",
        base64: png.toString("base64"),
      },
    ]);
  post(call, teacher, { attachmentIds: [a.id] });
  const bg = call("uploadBoardBackground", [
    {
      id: operation(),
      name: "背景.png",
      mime: "image/png",
      base64: png.toString("base64"),
    },
  ]);
  call("setBoardAppearance", [
    {
      operationId: operation(),
      baseRevision: 1,
      title: "原課程",
      description: "原說明",
      backgroundId: bg.id,
      backgroundTheme: { type: "upload" },
    },
  ]);
  const original = JSON.stringify(store.board("")),
    input = {
      operationId: operation(),
      title: "課程副本",
      baseVersion: store.board("").data.version,
    };
  const copy = call("copyBoard", [input]);
  assert.equal(call("copyBoard", [input]).boardId, copy.boardId);
  const row = store.board(copy.boardId);
  assert.equal(row.data.assets.length, 2);
  for (const a of row.data.assets) {
    assert.ok(!store.board("").data.assets.some((x) => x.fileId === a.fileId));
    assert.deepEqual(store.readFile(a.fileId), png);
  }
  call("deleteBoard", [
    {
      boardId: copy.boardId,
      operationId: operation(),
      baseRevision: 1,
      expectedTitle: row.data.title,
    },
  ]);
  assert.throws(
    () =>
      call(
        "getAttachment",
        [row.data.posts[0].id, row.data.posts[0].attachments[0].id],
        teacher,
        copy.boardId,
      ),
    (e) => e.code === "BOARD_DELETED",
  );
  call("restoreBoard", [
    {
      boardId: copy.boardId,
      operationId: operation(),
      baseRevision: 2,
      expectedTitle: row.data.title,
    },
  ]);
  assert.deepEqual(
    call("getBoard", [], teacher, copy.boardId).title,
    "課程副本",
  );
  assert.equal(JSON.stringify(store.board("")), original);
});
test("backup excludes credentials/sessions, validates data and detects corruption", (t) => {
  const { store } = fixture(t);
  store.setSetting("google", "credential-marker");
  store.put("session", "session-marker", { identity: teacher });
  const file = store.saveFile(png);
  const folder = path.join(temporary(), "backup");
  store.backup(folder);
  assert.equal(validateBackup(folder).files.length, 1);
  const backup = new Store(folder);
  assert.equal(backup.setting("google"), null);
  assert.equal(backup.record("session", "session-marker"), null);
  assert.deepEqual(backup.readFile(file), png);
  backup.close();
  writeFileSync(
    path.join(folder, "files", file + ".bin"),
    Buffer.alloc(png.length),
  );
  assert.throws(() => validateBackup(folder));
});
