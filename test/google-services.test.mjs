import test from "node:test";
import assert from "node:assert/strict";
import { GoogleServices } from "../src/server/google.mjs";
import { fixture, teacher, student, png, operation } from "./helpers.mjs";

test('Firebase Picker uses the current Firebase project and never decrypts legacy OAuth settings', async t => {
  const f = fixture(t), web = { apiKey: 'firebase-public-key', appId: '1:123456:web:abcdef' };
  let firebase = { web };
  const google = new GoogleServices(f.store, f.boards, {
    grant: () => 'current-project-token', firebaseConfig: () => firebase,
    config: () => ({ pickerApiKey: 'legacy-public-key', projectNumber: '654321' }),
  });
  const call = () => google.call('', 'getDrivePickerConfig', [], 'session', student, 'http://localhost:43110');
  assert.deepEqual(await call(), { connected: true, accessToken: 'current-project-token', apiKey: web.apiKey, appId: '123456' });
  firebase = null;
  assert.equal((await call()).appId, '654321');
});

test("Classroom chooses/paginates courses, previews full roster and returns persisted import summary", async (t) => {
  const f = fixture(t),
    requests = [];
  const course = { id: "123", name: "測試班", courseState: "ACTIVE" };
  const auth = {
    grant: () => "fixture-grant",
    session: () => ({ identity: teacher }),
    fetch: async (url) => {
      requests.push(new URL(url));
      const p = new URL(url);
      if (p.pathname.endsWith("/teachers/me"))
        return Response.json({ userId: "1" });
      if (p.pathname.endsWith("/students"))
        return Response.json({
          students: [
            {
              userId: "2",
              profile: {
                emailAddress: student.email,
                name: { fullName: student.name },
              },
            },
          ],
        });
      if (p.pathname.endsWith("/courses/123")) return Response.json(course);
      return Response.json({ courses: [course], nextPageToken: "next-page" });
    },
  };
  const google = new GoogleServices(f.store, f.boards, auth),
    call = (name, args = [], who = teacher) =>
      google.call(
        "",
        name,
        args,
        "test-session",
        who,
        "http://127.0.0.1:43110",
      );
  const courses = await call("listClassroomCourses");
  assert.equal(courses.courses[0].name, "測試班");
  assert.equal(courses.nextPageToken, "next-page");
  assert.equal(requests[0].searchParams.get("teacherId"), "me");
  const preview = await call("previewClassroomRoster", ["123"]);
  assert.equal(preview.students.length, 1);
  const input = { operationId: operation(), snapshotId: preview.snapshotId },
    saved = await call("importClassroomRoster", [input]);
  assert.equal(saved.summary.courseName, "測試班");
  assert.equal(saved.summary.added, 1);
  assert.equal(saved.roster.students[0].email, student.email);
  f.store.remove("classroom-preview", preview.snapshotId);
  assert.equal((await call("importClassroomRoster", [input])).summary.total, 1);
  await assert.rejects(
    () => call("previewClassroomRoster", ["123"], student),
    (e) => e.code === "FORBIDDEN",
  );
  assert.equal(f.store.board("").data.classroomRoster.students.length, 1);
});
test("Drive selected file import copies bytes to local storage, not source file links", async (t) => {
  const f = fixture(t),
    requests = [],
    auth = {
      grant: () => "fixture-drive-grant",
      session: () => ({ identity: student }),
      fetch: async (url) => {
        requests.push(url);
        return new URL(url).searchParams.get("alt") === "media"
          ? new Response(png)
          : Response.json({
              id: "google-file-test",
              name: "已選取圖片.png",
              mimeType: "image/png",
              size: String(png.length),
              capabilities: { canDownload: true },
            });
      },
    };
  const google = new GoogleServices(f.store, f.boards, auth),
    input = { id: operation(), fileId: "google-file-test" };
  const r = await google.call(
    "",
    "beginDriveImport",
    [input],
    "session",
    student,
    "http://127.0.0.1:43110",
  );
  assert.equal(r.done, true);
  assert.equal(r.asset.name, "已選取圖片.png");
  assert.equal(requests.length, 2);
  const asset = f.store.board("").data.assets[0];
  assert.match(asset.fileId, /^[a-f0-9]{64}$/);
  assert.deepEqual(f.store.readFile(asset.fileId), png);
  assert.equal(asset.source, "drive");
});
