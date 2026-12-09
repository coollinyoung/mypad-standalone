/** 選用 Google 服務：只讀取教師／學生個別授權的資料，檔案副本寫入本機。 */
import * as C from "../web/bundle.js";
import { randomId, hash } from "./database.mjs";
export class GoogleServices {
  constructor(store, boards, auth) {
    this.store = store;
    this.boards = boards;
    this.auth = auth;
  }
  async get(url, token, kind, raw = false) {
    const response = await this.auth.fetch(url, {
      headers: { Authorization: "Bearer " + this.auth.grant(token, kind) },
      signal: AbortSignal.timeout(60000),
    });
    if (response.status === 401)
      C.fail(
        kind === "drive" ? "DRIVE_CONNECT" : "CLASSROOM_CONNECT",
        "Google 授權過期，請重新連接。",
      );
    if (response.status === 403)
      C.fail(
        "GOOGLE_FORBIDDEN",
        "Google 未允許讀取。請確認 API 已啟用、帳號與授權範圍正確。",
      );
    if (!response.ok)
      C.fail("GOOGLE_ERROR", "Google 服務暫時無法完成操作，請稍後重試。");
    return raw ? response : response.json();
  }
  async call(id, name, args, token, identity, origin) {
    const row = this.boards.entry(id),
      b = row.data;
    C.requireMember(b, identity);
    if (name === "getClassroomRoster") {
      C.requireTeacher(b, identity);
      let connected = false;
      try {
        this.auth.grant(token, "classroom");
        connected = true;
      } catch {}
      return { connected, roster: C.classroomRoster(b, identity) };
    }
    if (name === "getDrivePickerConfig") {
      C.requireInteraction(b, "drive");
      let accessToken;
      try {
        accessToken = this.auth.grant(token, "drive");
      } catch {
        return { connected: false };
      }
      // Firebase 取得的 Drive 授權屬於新專案；Picker appId 必須使用相同專案。
      // 不可沿用舊版 OAuth 的專案編號，否則選檔成功後仍可能無法讀取檔案。
      const firebase = this.auth.firebaseConfig?.();
      const config = firebase ? {
        pickerApiKey: firebase.web.apiKey,
        projectNumber: firebase.web.appId.split(':')[1],
      } : this.auth.config();
      if (!config?.pickerApiKey || !/^\d+$/.test(config.projectNumber))
        C.fail(
          "PICKER_SETUP",
          "請老師在桌面設定補上 Google Picker API 金鑰與專案編號。",
        );
      return {
        connected: true,
        accessToken,
        apiKey: config.pickerApiKey,
        appId: config.projectNumber,
      };
    }
    if (name === "beginDriveImport" || name === "importDriveAttachment") {
      C.assertCanPost(b, identity);
      C.requireInteraction(b, "drive");
      const input = args[0];
      if (!/^[A-Za-z0-9_-]{5,200}$/.test(input?.fileId || ""))
        C.fail("INVALID_FILE", "Drive 檔案識別碼不正確");
      const endpoint =
        "https://www.googleapis.com/drive/v3/files/" +
        encodeURIComponent(input.fileId);
      const meta = await this.get(
        endpoint + "?fields=id,name,mimeType,size,capabilities(canDownload)",
        token,
        "drive",
      );
      if (meta.capabilities?.canDownload === false)
        C.fail("FILE_FORBIDDEN", "此 Drive 檔案不允許下載");
      const native = String(meta.mimeType).startsWith(
        "application/vnd.google-apps.",
      );
      if (
        native &&
        !["document", "spreadsheet", "presentation", "drawing"].some(
          (k) => meta.mimeType === "application/vnd.google-apps." + k,
        )
      )
        C.fail("INVALID_FILE", "此 Google 檔案類型無法匯入");
      if (Number(meta.size) > C.MAX_FILE_BYTES)
        C.fail("FILE_SIZE", "單檔上限 100 MB");
      const response = await this.get(
        endpoint +
          (native ? "/export?mimeType=application%2Fpdf" : "?alt=media"),
        token,
        "drive",
        true,
      );
      const chunks = [];
      let size = 0;
      for await (const chunk of response.body) {
        size += chunk.length;
        if (size > C.MAX_FILE_BYTES) C.fail("FILE_SIZE", "單檔上限 100 MB");
        chunks.push(chunk);
      }
      const bytes = Buffer.concat(chunks);
      return this.store.transaction(() => {
        this.auth.session(token);
        const latest = this.boards.entry(id);
        const asset = this.boards.saveAsset(
          latest,
          identity,
          {
            id: input.id,
            name: meta.name + (native ? ".pdf" : ""),
            mime: native ? "application/pdf" : meta.mimeType,
          },
          bytes,
          "drive",
        );
        return name === "importDriveAttachment"
          ? asset
          : { done: true, offset: bytes.length, size: bytes.length, asset };
      });
    }
    if (name === "importDriveAttachmentChunk") {
      C.assertCanPost(b, identity);
      const a = b.assets?.find(
        (a) =>
          a.id === args[0]?.id &&
          a.ownerSub === identity.sub &&
          a.source === "drive",
      );
      if (!a || a.status !== "ready")
        C.fail("DRIVE_CONNECT", "請重新選取 Drive 檔案");
      return this.boards.progress(a);
    }
    C.requireTeacher(b, identity);
    const get = (path, params = {}) =>
      this.get(
        "https://classroom.googleapis.com/v1/" +
          path +
          "?" +
          new URLSearchParams(params),
        token,
        "classroom",
      );
    if (name === "listClassroomCourses") {
      if (
        args[0] != null &&
        (typeof args[0] !== "string" || args[0].length > 2048)
      )
        C.fail("INVALID_INPUT", "班級分頁不正確");
      const data = await get("courses", {
        teacherId: "me",
        pageSize: 100,
        ...(args[0] ? { pageToken: args[0] } : {}),
      });
      return {
        courses: (data.courses || [])
          .filter((c) => ["ACTIVE", "ARCHIVED"].includes(c.courseState))
          .map(C.classroomCourse),
        nextPageToken: data.nextPageToken || null,
      };
    }
    if (name === "previewClassroomRoster") {
      const courseId = args[0];
      if (!/^\d{1,100}$/.test(courseId || ""))
        C.fail("INVALID_INPUT", "請選擇班級");
      await get("courses/" + courseId + "/teachers/me");
      const course = C.classroomCourse(await get("courses/" + courseId));
      let pageToken = "",
        rows = [];
      const seen = new Set();
      for (let i = 0; i < 30; i++) {
        const result = await get("courses/" + courseId + "/students", {
          pageSize: 100,
          ...(pageToken ? { pageToken } : {}),
        });
        rows.push(...(result.students || []));
        if (rows.length > 1000) C.fail("CLASS_FULL", "名單超過匯入上限");
        pageToken = result.nextPageToken;
        if (!pageToken) break;
        if (seen.has(pageToken)) C.fail("CLASSROOM_DATA", "班級分頁異常");
        seen.add(pageToken);
      }
      if (pageToken) C.fail("CLASSROOM_DATA", "名單尚未完整取得");
      const snapshotId = randomId(),
        students = C.classroomStudents(rows),
        snapshot = {
          id: snapshotId,
          sub: identity.sub,
          sessionKey: hash(token),
          boardId: id,
          course,
          students,
        };
      C.requireTeacher(
        this.boards.entry(id).data,
        this.auth.session(token).identity,
      );
      this.store.put("classroom-preview", snapshotId, snapshot, 600000);
      return { snapshotId, course, students, expiresAt: Date.now() + 600000 };
    }
    if (name === "importClassroomRoster")
      return this.store.transaction(() => {
        const latest = this.boards.entry(id),
          input = args[0],
          snapshot = this.store.record(
            "classroom-preview",
            input?.snapshotId || "",
          );
        C.requireTeacher(latest.data, this.auth.session(token).identity);
        const previous = (latest.data.classroomRoster?.operations || []).some(
          (o) => o.operationId === input?.operationId,
        );
        if (
          !previous &&
          (!snapshot ||
            snapshot.sub !== identity.sub ||
            snapshot.sessionKey !== hash(token) ||
            snapshot.boardId !== id)
        )
          C.fail("CLASSROOM_PREVIEW_EXPIRED", "請重新預覽名單");
        const result = C.mergeClassroomRoster(
          latest.data,
          identity,
          snapshot,
          input,
          new Date().toISOString(),
        );
        if (result.changed) this.store.saveBoard(latest);
        return {
          saved: true,
          summary: result.summary,
          roster: C.classroomRoster(latest.data, identity),
          board: this.boards.view(latest, identity),
        };
      });
    C.fail("INVALID_INPUT", "不支援這項 Google 操作");
  }
}
