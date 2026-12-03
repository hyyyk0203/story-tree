/* yq.js已升级为yq4.js（12-03 15:48用户卡设计版·YQ03）——此壳只为旧html路由转发，新html直接映射yq4 */
window.MOD.yq = {
  route: async (p) => { await window.loadMod('yq4'); return window.MOD.yq4.route(p); },
  list: async () => { await window.loadMod('yq4'); return window.MOD.yq4.list(); }
};