/* yq5.js已升级为yq6.js（12-03 20:10 v8·CDN竞速旧版根治=再换新名）——此壳转发 */
window.MOD = window.MOD || {};
MOD.yq5 = {
  route: async (p) => { await window.loadMod('yq6'); return window.MOD.yq6.route(p); },
  list: async () => { await window.loadMod('yq6'); return window.MOD.yq6.list(); }
};
