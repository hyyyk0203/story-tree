/* yq4.js已升级为yq5.js（12-03 16:18 v6·gcore缓存旧版根治=换新名）——此壳为竞速兜底/旧html转发 */
window.MOD.yq4 = {
  route: async (p) => { await window.loadMod('yq5'); return window.MOD.yq5.route(p); },
  list: async () => { await window.loadMod('yq5'); return window.MOD.yq5.list(); }
};