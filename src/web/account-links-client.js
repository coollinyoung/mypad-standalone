/** 顯示經伺服器驗證的目前身分；舊帳號轉換只在原生管理程式進行。 */
export function setupAccountLinks({ document, api, context, handle }) {
  const $ = (id) => document.getElementById(id),
    dialog = $("accountLinksDialog");
  let generation = 0;
  const open = async () => {
    const epoch = ++generation,
      token = context().token;
    try {
      const result = await api("getLoginAccounts", token);
      if (epoch !== generation || token !== context().token) return;
      $("functionDrawer").close();
      $("accountLinksIdentity").textContent = [
        result.identity.name,
        result.identity.email,
        result.identity.school,
      ]
        .filter(Boolean)
        .join(" · ");
      dialog.showModal();
    } catch (e) {
      handle(e);
    }
  };
  $("accountLinksButton").onclick = $("homeAccountLinks").onclick = open;
  $("accountLinksClose").onclick = () => dialog.close();
  return {
    reset() {
      generation++;
      dialog.close();
      $("accountLinksIdentity").textContent = "";
    },
  };
}
