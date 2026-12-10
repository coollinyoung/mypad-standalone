/**
 * 【繁體中文註解版】新北入口與登入狀態機
 * checking、idle、preparing、redirecting、finishing、signedIn 控制按鈕文字與可見性；登入成功後整個登入區隱藏。
 * generation 防止舊登入請求在登出後重新接管畫面。PKCE verifier 先保存並確認寫入，再前往 新北官方頁面。
 * 閱讀索引：README.md、docs/ARCHITECTURE.md；沿用 MyPad 共用資料規則，Windows 持久化見 src/server。
 */
// 每個提供者只按一次即可直接前往官方頁面，不再出現第二個繼續登入按鈕。
// A delayed request must never reopen login after logout or a newer attempt.
/**
 * setupLogin — 以注入的 api、pending、launch 等介面組成登入狀態機，便於測試而不必真的登入新北。回傳控制方法供主程式處理既有 session、登出及回跳。
 */
export function setupLogin({
  document,
  api,
  pending,
  id,
  digest,
  launch,
  flush = async () => {},
  target = () => null,
  home = () => false,
  accept,
  afterLogin,
  hasSession,
  sessionToken = () => null,
  confirmLink = async () => null,
  tell,
  handle,
  now = Date.now,
}) {
  const $ = (id) => document.getElementById(id);
  // 代次 generation 每次新操作遞增，舊請求回來時即使成功也不能更動較新的狀態。
  let phase = "checking",
    generation = 0,
    destination,
    provider = "ntpc",
    providers = { ntpc: true };
  const initialHash = new URLSearchParams(window.location.hash.slice(1));
  let ownerSetup = initialHash.get("ntpcSetup");
  if (ownerSetup) {
    initialHash.delete("ntpcSetup");
    const url = new URL(window.location.href);
    url.hash = initialHash.toString();
    window.history.replaceState({}, "", url.href);
    // 初始能力碼先保留在目前控制器；begin 的 try/catch 會連 verifier 一起持久化。
    // 若網站儲存被封鎖，需顯示可操作的錯誤，不能在頁面初始化時直接崩潰。
  } else {
    const saved = pending.get();
    if (saved?.ownerSetup && now() - saved.at < 600000)
      ownerSetup = saved.ownerSetup;
  }
  function cancel() {
    destination?.cancel();
    destination = null;
  }
  function show(next) {
    phase = next;
    const signedIn = next === "signedIn",
      checking = next === "checking";
    $("loginLoading").hidden = !checking;
    $("loginPanel").hidden = checking || signedIn;
    if ($("ntpcLoginButton")) {
      $("ntpcLoginButton").hidden = checking || signedIn || !providers.ntpc;
      $("ntpcLoginButton").disabled = next !== "idle";
      $("ntpcLoginButton").textContent =
        provider === "ntpc" &&
        ["preparing", "redirecting", "finishing"].includes(next)
          ? "正在前往新北登入…"
          : "使用新北市教育帳號登入";
    }
    $("finishButton").disabled = next === "finishing" || next === "preparing";
    if (signedIn) {
      $("handoffCode").value = "";
      $("loginFallback").open = false;
    }
  }
  function signedIn() {
    generation++;
    cancel();
    show("signedIn");
  }
  function reset() {
    generation++;
    cancel();
    pending.clear();
    ownerSetup = null;
    show("idle");
    $("handoffCode").value = "";
    $("loginFallback").open = false;
  }
  /**
   * begin — 點一次就準備登入並導向新北。先建立可導向目標，再保存 verifier、flush 儲存、向伺服器取得授權網址；每個 await 後核對代次以防取消後繼續。
   */
  async function begin(selectedProvider = "ntpc", linking = false) {
    if (
      !providers[selectedProvider] ||
      (linking
        ? !hasSession() || phase !== "signedIn"
        : phase !== "idle" || hasSession())
    )
      return;
    provider = selectedProvider;
    const request = ++generation;
    show("preparing");
    try {
      destination = launch();
      const verifier = id();
      pending.set({
        verifier,
        at: now(),
        wordcloud: target(),
        linking,
        ownerSetup,
      });
      await flush();
      if (request !== generation) return;
      const challenge = await digest(verifier);
      if (request !== generation) return;
      const view = home() ? "home" : "board";
      const r = await api("beginNtpcLogin", challenge, view, ownerSetup);
      if (request !== generation) return;
      show("redirecting");
      await destination.navigate(r.url);
      if (request !== generation) return;
      destination = null;
      show("idle");
      tell("已開啟新北市教育帳號登入頁，請完成驗證。");
    } catch (e) {
      if (request === generation) {
        cancel();
        show(hasSession() ? "signedIn" : "idle");
        handle(e);
      }
    }
  }
  /**
   * finish — 使用短期交接碼及原 verifier 交換 MyPad session，清除待登入資料後載入看板。不能只因回到頁面就假設已登入。
   */
  async function finish(code) {
    if (phase === "finishing") return;
    const request = ++generation;
    cancel();
    show("finishing");
    try {
      const p = pending.get();
      if (!p?.verifier || !Number.isFinite(p.at) || now() - p.at > 600000)
        throw {
          message:
            "找不到本次登入資料或已逾時 [NTPC-C01]，請在原分頁重新登入。首次建立教學空間，請回到桌面 MyPad，重新按「使用新北帳號建立教學空間」。",
        };
      let r = await api("finishLogin", code.trim(), p.verifier);
      if (request !== generation) return;
      if (r.migrationPending) {
        pending.clear();
        ownerSetup = null;
        show("idle");
        tell(
          "新北身分已驗證。請原教師在本機管理程式「舊帳號轉換」核對並確認，再以新北帳號重新登入。",
        );
        return;
      }
      if (r.confirmLink) r = await confirmLink(r);
      if (request !== generation) return;
      pending.clear();
      ownerSetup = null;
      if (!r) {
        show(hasSession() ? "signedIn" : "idle");
        await afterLogin();
        return;
      }
      accept(r, p);
      show("signedIn");
      tell("");
      await flush();
      if (request !== generation) return;
      await afterLogin();
    } catch (e) {
      if (request === generation) {
        show(hasSession() ? "signedIn" : "idle");
        // 建立用能力碼在 begin 已使用，舊分頁無法自行補發；明確指向原生入口。
        const message = e.message || "登入未完成。";
        handle(
          ownerSetup && !message.includes("回到桌面 MyPad")
            ? {
                ...e,
                message:
                  message +
                  " 首次建立未完成，請回到桌面 MyPad，重新按「使用新北帳號建立教學空間」，並在新開的分頁完成登入。",
              }
            : e,
        );
      }
    }
  }
  if ($("ntpcLoginButton")) $("ntpcLoginButton").onclick = () => begin("ntpc");
  $("finishButton").onclick = () => finish($("handoffCode").value);
  show("checking");
  return {
    begin,
    finish,
    reset,
    signedIn,
    showLogin: () => show("idle"),
    unavailable: () => show("unavailable"),
    configure(value) {
      providers = value || { ntpc: true };
      show(phase);
    },
    hasOwnerSetup: () => !!ownerSetup,
  };
}
