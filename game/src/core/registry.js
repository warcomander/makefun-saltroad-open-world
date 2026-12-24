// SALTROAD module registry: every mechanic file registers itself here,
// so the boot pipeline can prove each system is lit (ctx.touched).
window.SR = {
  modules: {}, touched: [], builders: [], updaters: [],
  register: function (name, api) {
    this.modules[name] = api; this.touched.push(name);
    if (api && api.build) this.builders.push([name, api]);
    if (api && api.update) this.updaters.push([name, api]);
    return api;
  },
  get: function (name) { return this.modules[name]; },
  clamp: function (v, a, b) { return Math.max(a, Math.min(b, v)); },
  lerp: function (a, b, t) { return a + (b - a) * t; },
  dist2d: function (ax, az, bx, bz) { var dx = ax - bx, dz = az - bz; return Math.sqrt(dx * dx + dz * dz); }
};
