/**
 * 【繁體中文註解版】Google／新北入口與登入狀態機
 * checking、idle、preparing、redirecting、finishing、signedIn 控制按鈕文字與可見性；登入成功後整個登入區隱藏。
 * generation 防止舊登入請求在登出後重新接管畫面。PKCE verifier 先保存並確認寫入，再前往 Google 選帳號頁。
 * 閱讀索引：README.md、docs/ARCHITECTURE.md；沿用 MyPad 共用資料規則，Windows 持久化見 src/server。
 */
// 每個提供者只按一次即可直接前往官方頁面，不再出現第二個繼續登入按鈕。
// A delayed request must never reopen login after logout or a newer attempt.
/**
 * setupLogin — 以注入的 api、pending、launch 等介面組成登入狀態機，便於測試而不必真的登入 Google。回傳控制方法供主程式處理既有 session、登出及回跳。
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
  firebase = null,
}) {
  const $ = (id) => document.getElementById(id);
  // 代次 generation 每次新操作遞增，舊請求回來時即使成功也不能更動較新的狀態。
  let phase = 'checking',
    generation = 0,
    destination,
    provider = 'google',
    providers = { google: true, ntpc: false };
  const initialHash = new URLSearchParams(window.location.hash.slice(1));
  let ownerSetup = initialHash.get('ntpcSetup');
  if (ownerSetup) {
    initialHash.delete('ntpcSetup');
    const url = new URL(window.location.href); url.hash = initialHash.toString();
    window.history.replaceState({}, '', url.href);
    pending.set({ ownerSetup, at: now() });
  } else {
    const saved = pending.get();
    if (saved?.ownerSetup && now() - saved.at < 600000) ownerSetup = saved.ownerSetup;
  }
  function cancel() {
    destination?.cancel();
    destination = null;
  }
  function show(next) {
    phase = next;
    const signedIn = next === 'signedIn',
      checking = next === 'checking';
    $('loginLoading').hidden = !checking;
    $('loginPanel').hidden = checking || signedIn;
    $('loginButton').hidden = checking || signedIn || !providers.google;
    $('loginButton').disabled = next !== 'idle';
    $('loginButton').textContent =
      next === 'preparing'
        ? '正在準備登入…'
        : next === 'redirecting'
          ? '正在前往 Google…'
          : next === 'finishing'
            ? '正在完成登入…'
            : '使用 Google 登入';
    if ($('ntpcLoginButton')) {
      $('ntpcLoginButton').hidden = checking || signedIn || !providers.ntpc;
      $('ntpcLoginButton').disabled = next !== 'idle';
      $('ntpcLoginButton').textContent = provider === 'ntpc' && ['preparing', 'redirecting', 'finishing'].includes(next)
        ? '正在前往新北登入…' : '使用新北市教育帳號登入';
    }
    $('finishButton').disabled = next === 'finishing' || next === 'preparing';
    if (signedIn) {
      $('handoffCode').value = '';
      $('loginFallback').open = false;
    }
  }
  function signedIn() {
    generation++;
    cancel();
    show('signedIn');
  }
  function reset() {
    generation++;
    cancel();
    pending.clear();
    show('idle');
    $('handoffCode').value = '';
    $('loginFallback').open = false;
  }
  /**
   * begin — 點一次就準備登入並導向 Google。先建立可導向目標，再保存 verifier、flush 儲存、向伺服器取得授權網址；每個 await 後核對代次以防取消後繼續。
   */
  async function begin(selectedProvider = 'google', linking = false) {
    if (!providers[selectedProvider] || (linking ? !hasSession() || phase !== 'signedIn' : phase !== 'idle' || hasSession())) return;
    provider = selectedProvider;
    const request = ++generation;
    show('preparing');
    try {
      // This must run before the first await for the direct-link popup fallback.
      const firebaseResult = provider === 'google' && firebase?.enabled ? firebase.start() : null;
      if (!firebaseResult) destination = launch();
      const verifier = id();
      pending.set({ verifier, at: now(), wordcloud: target(), linking, ownerSetup });
      await flush();
      if (request !== generation) return;
      const challenge = await digest(verifier);
      if (request !== generation) return;
      const view = home() ? 'home' : 'board';
      const r = await (linking
        ? api('beginAccountLink', sessionToken(), provider, challenge, view)
        : provider === 'ntpc'
          ? api('beginNtpcLogin', challenge, view, ownerSetup)
          : api('beginLogin', challenge, view));
      if (request !== generation) return;
      if (r.firebase) {
        if (!firebaseResult) throw Error('登入設定已更新，請重新整理後再登入。');
        const result = await firebaseResult;
        if (request !== generation) return;
        show('finishing');
        let completed = await api('completeFirebaseLogin', r.requestId, result.idToken, verifier);
        if (request !== generation) return;
        if (completed.confirmLink) completed = await confirmLink(completed);
        if (request !== generation) return;
        const saved = pending.get(); pending.clear(); ownerSetup = null;
        if (!completed) { show(hasSession() ? 'signedIn' : 'idle'); await afterLogin(); return; }
        accept(completed, saved);
        show('signedIn'); tell(''); await flush();
        if (request === generation) await afterLogin();
        return;
      }
      if (firebaseResult) throw Error('登入設定已更新，請重新整理後再登入。');
      show('redirecting');
      await destination.navigate(r.url);
      if (request !== generation) return;
      destination = null;
      show('idle');
      tell('已開啟' + (provider === 'ntpc' ? '新北市教育帳號' : ' Google ') + '登入頁，請完成驗證。');
    } catch (e) {
      if (request === generation) {
        cancel();
        show(hasSession() ? 'signedIn' : 'idle');
        handle(e);
      }
    }
  }
  /**
   * finish — 使用短期交接碼及原 verifier 交換 MyPad session，清除待登入資料後載入看板。不能只因回到頁面就假設已登入。
   */
  async function finish(code) {
    if (phase === 'finishing') return;
    const request = ++generation;
    cancel();
    show('finishing');
    try {
      const p = pending.get();
      if (!p || now() - p.at > 600000)
        throw { message: '請回到開始登入的原看板，或重新登入。' };
      let r = await api('finishLogin', code.trim(), p.verifier);
      if (request !== generation) return;
      if (r.confirmLink) r = await confirmLink(r);
      if (request !== generation) return;
      pending.clear();
      ownerSetup = null;
      if (!r) { show(hasSession() ? 'signedIn' : 'idle'); await afterLogin(); return; }
      accept(r, p);
      show('signedIn');
      tell('');
      await flush();
      if (request !== generation) return;
      await afterLogin();
    } catch (e) {
      if (request === generation) {
        show(hasSession() ? 'signedIn' : 'idle');
        handle(e);
      }
    }
  }
  $('loginButton').onclick = () => begin('google');
  if ($('ntpcLoginButton')) $('ntpcLoginButton').onclick = () => begin('ntpc');
  $('finishButton').onclick = () => finish($('handoffCode').value);
  show('checking');
  return {
    begin,
    finish,
    reset,
    signedIn,
    showLogin: () => show('idle'),
    unavailable: () => show('unavailable'),
    configure(value) { providers = value || { google: true, ntpc: false }; firebase?.configure(providers); show(phase); },
    hasOwnerSetup: () => !!ownerSetup,
  };
}
