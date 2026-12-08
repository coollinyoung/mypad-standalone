/** 帳號綁定分成登入驗證及明確確認；取消不修改任何帳號或作品。 */
export function setupAccountLinks({ document, api, context, begin, tell, handle }) {
  const $ = id => document.getElementById(id), dialog = $('accountLinksDialog'), confirm = $('accountLinkConfirm');
  let generation = 0;
  const label = provider => provider === 'ntpc' ? '新北市教育帳號' : 'Google 帳號';
  const describe = identity => [identity.name, identity.email, identity.school].filter(Boolean).join(' · ');
  const open = async () => {
    const epoch = ++generation, token = context().token;
    try {
      const result = await api('getLoginAccounts', token);
      if (epoch !== generation || token !== context().token) return;
      $('functionDrawer').close();
      $('accountLinksIdentity').textContent = describe(result.identity);
      for (const provider of ['ntpc', 'google']) {
        const button = $(provider + 'LinkButton'), linked = result.linked.includes(provider);
        button.disabled = linked || !result.available[provider];
        button.textContent = linked ? '已連結' + label(provider) : result.available[provider]
          ? '綁定' + label(provider) : '請先在桌面設定 Google 登入';
      }
      dialog.showModal();
    } catch (e) { handle(e); }
  };
  $('accountLinksButton').onclick = open;
  $('homeAccountLinks').onclick = open;
  for (const provider of ['ntpc', 'google']) $(provider + 'LinkButton').onclick = () => {
    dialog.close(); begin(provider);
  };
  $('accountLinksClose').onclick = () => dialog.close();
  return {
    reset() {
      generation++;
      dialog.close();
      confirm.close('cancel');
      for (const id of ['accountLinksIdentity', 'accountLinkCurrent', 'accountLinkNew']) $(id).textContent = '';
    },
    async confirm(result) {
      const token = context().token;
      if (!token) throw { message: '原登入已過期，請重新登入後再綁定。' };
      $('accountLinkCurrent').textContent = describe(result.current);
      $('accountLinkNew').textContent = label(result.provider) + '：' + describe(result.profile);
      $('accountLinkStatus').textContent = '';
      confirm.returnValue = '';
      confirm.showModal();
      const agreed = await new Promise(resolve => {
        confirm.addEventListener('close', () => resolve(confirm.returnValue === 'confirm'), { once: true });
      });
      if (context().token !== token) throw { message: '登入身分已改變，請重新綁定。' };
      if (!agreed) {
        await api('cancelAccountLink', token, result.ticket);
        tell('已取消帳號綁定，原課程與作品未變更。');
        return null;
      }
      const saved = await api('confirmAccountLink', token, result.ticket);
      if (context().token !== token) throw { message: '登入身分已改變，請重新登入。' };
      tell('帳號已綁定，兩種登入方式可使用相同的課程與作品。');
      return saved;
    },
  };
}
