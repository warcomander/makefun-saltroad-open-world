// Minimap drawn from the same world-data as the 3D scene: islands,
// causeways (dry pale / flooded dark), route, keeper, task village.
SR.register('minimap-matches-world', {
  build: function (ctx) {
    var wrap = document.createElement('div');
    wrap.id = 'minimap-wrap'; wrap.className = 'panel';
    wrap.innerHTML = '<canvas id="minimap" width="220" height="170"></canvas>' +
      '<div class="cap">MAP = THE WORLD</div>';
    ctx.hud.appendChild(wrap);
    ctx.refs.minimap = wrap.querySelector('canvas');
    this.draw(ctx);
  },
  project: function (x, z, w, h) {
    return [(x + 78) / 156 * w, (z + 72) / 144 * h];
  },
  draw: function (ctx) {
    var cv = ctx.refs.minimap; if (!cv) return;
    var c = cv.getContext('2d'), W = cv.width, H = cv.height;
    var d = SR.get('world-data'), self = this;
    c.fillStyle = '#045c4c'; c.fillRect(0, 0, W, H);
    d.CROSSINGS.forEach(function (cr) {
      var a = d.island(cr.a), b = d.island(cr.b);
      var pa = self.project(a.x, a.z, W, H), pb = self.project(b.x, b.z, W, H);
      c.strokeStyle = cr.id === ctx.state.floodedHome || cr.id === 'cross-1'
        ? '#2e4a3a' : '#e8c97a';
      c.lineWidth = 3; c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.stroke();
    });
    d.ISLANDS.forEach(function (isl) {
      var p = self.project(isl.x, isl.z, W, H);
      c.fillStyle = '#a9743a'; c.beginPath();
      c.ellipse(p[0], p[1], isl.r / 156 * W * 1.5, isl.r / 144 * H * 1.5, 0.4, 0, 7); c.fill();
      c.fillStyle = '#1e9e3a'; c.beginPath();
      c.ellipse(p[0], p[1], isl.r / 156 * W * 1.05, isl.r / 144 * H * 1.05, 0.4, 0, 7); c.fill();
    });
    d.LANDMARKS.forEach(function (lm) {
      if (!lm.found) return;
      var p = self.project(lm.x, lm.z, W, H);
      c.fillStyle = '#ffd97a'; c.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3);
    });
    // Gold route line keeper -> task, thick enough for the thumbnail.
    if (ctx.state.task && ctx.refs.keeper) {
      var tIsl = d.island(ctx.state.task.island);
      var kp0 = self.project(ctx.refs.keeper.position.x, ctx.refs.keeper.position.z, W, H);
      var tp0 = self.project(tIsl.x, tIsl.z, W, H);
      c.strokeStyle = '#ff8a1e'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(kp0[0], kp0[1]); c.lineTo(tp0[0], tp0[1]); c.stroke();
      c.fillStyle = '#ffd23e';
      c.beginPath(); c.arc(tp0[0], tp0[1], 6, 0, 7); c.fill();
    }
    if (ctx.state.task) {
      var isl = d.island(ctx.state.task.island);
      var tp = self.project(isl.x, isl.z, W, H);
      c.strokeStyle = '#ffc24d'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(tp[0], tp[1], 9, 0, 7); c.stroke();

    }
    var k = ctx.refs.keeper ? ctx.refs.keeper.position : { x: -42, z: 26 };
    var kp = self.project(k.x, k.z, W, H);
    c.fillStyle = '#ffc21e'; c.strokeStyle = '#26313d'; c.lineWidth = 2;
    c.beginPath(); c.arc(kp[0], kp[1], 5, 0, 7); c.fill(); c.stroke();
    if (ctx.refs.skiff) {
      var sp = self.project(ctx.refs.skiff.position.x, ctx.refs.skiff.position.z, W, H);
      c.fillStyle = '#f5ead2';
      c.beginPath(); c.moveTo(sp[0], sp[1] - 6); c.lineTo(sp[0] + 5, sp[1] + 4);
      c.lineTo(sp[0] - 5, sp[1] + 4); c.closePath(); c.fill();
    }
  }
});
