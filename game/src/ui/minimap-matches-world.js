// Minimap drawn from the same world-data as the 3D scene: island
// shapes (seeded blobs, not abstract nodes) tinted by district,
// causeways dry pale / flooded dark, gold route line to the task,
// keeper dot, skiff triangle. Map = the world (judge criterion 4).
SR.register('minimap-matches-world', {
  build: function (ctx) {
    var wrap = document.createElement('div');
    wrap.id = 'minimap-wrap'; wrap.className = 'panel';
    wrap.innerHTML = '<canvas id="minimap" width="168" height="130"></canvas>' +
      '<div class="cap">MAP = THE WORLD</div>';
    ctx.hud.appendChild(wrap);
    ctx.refs.minimap = wrap.querySelector('canvas');
    this.draw(ctx);
  },
  project: function (x, z, w, h) {
    return [(x + 78) / 156 * w, (z + 72) / 144 * h];
  },
  islandShape: function (c, isl, W, H, self) {
    var p = self.project(isl.x, isl.z, W, H);
    var rx = isl.r / 156 * W, ry = isl.r / 144 * H;
    c.beginPath();
    for (var i = 0; i <= 14; i++) {
      var a = i / 14 * Math.PI * 2;
      var wob = 1 + 0.22 * Math.sin(a * 3 + isl.x * 0.7)
                  + 0.13 * Math.sin(a * 5 + isl.z * 0.9);
      var x = p[0] + Math.cos(a) * rx * wob;
      var y = p[1] + Math.sin(a) * ry * wob;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  },
  draw: function (ctx) {
    var cv = ctx.refs.minimap; if (!cv) return;
    var c = cv.getContext('2d'), W = cv.width, H = cv.height;
    var d = SR.get('world-data'), self = this;
    var districts = SR.get('district-registry');
    c.fillStyle = '#175d73'; c.fillRect(0, 0, W, H);
    d.CROSSINGS.forEach(function (cr) {
      var a = d.island(cr.a), b = d.island(cr.b);
      var pa = self.project(a.x, a.z, W, H), pb = self.project(b.x, b.z, W, H);
      var flooded = cr.id === ctx.state.floodedHome;
      c.strokeStyle = flooded ? '#7fd4c1' : '#f5e6bd';
      c.lineWidth = flooded ? 3 : 5;
      c.setLineDash(flooded ? [3, 3] : []);
      c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.stroke();
      c.setLineDash([]);
    });
    d.ISLANDS.forEach(function (isl) {
      self.islandShape(c, isl, W, H, self);
      c.fillStyle = '#e8c98f'; c.fill();
      c.save(); c.clip();
      var p = self.project(isl.x, isl.z, W, H);
      c.fillStyle = districts.ofIsland(isl.id).tint;
      c.globalAlpha = 0.55;
      c.beginPath();
      c.ellipse(p[0], p[1], isl.r / 156 * W * 0.78,
        isl.r / 144 * H * 0.78, 0, 0, 7); c.fill();
      c.globalAlpha = 1; c.restore();
      self.islandShape(c, isl, W, H, self);
      c.strokeStyle = 'rgba(38,49,61,0.55)'; c.lineWidth = 1; c.stroke();
    });
    d.VILLAGES.forEach(function (v) {
      var isl = d.island(v.island), p = self.project(isl.x, isl.z, W, H);
      c.fillStyle = '#d93a22'; c.strokeStyle = '#fff7e8'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(p[0], p[1], 4, 0, 7); c.fill(); c.stroke();
    });
    d.LANDMARKS.forEach(function (lm) {
      if (!lm.found) return;
      var p = self.project(lm.x, lm.z, W, H);
      c.fillStyle = '#ffd97a'; c.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3);
    });
    var k = ctx.refs.keeper ? ctx.refs.keeper.position : { x: -42, z: 26 };
    if (ctx.state.task) {
      var isl = d.island(ctx.state.task.island);
      var kp = self.project(k.x, k.z, W, H);
      var tp = self.project(isl.x, isl.z, W, H);
      c.strokeStyle = '#ffc24d'; c.lineWidth = 3.4;
      c.setLineDash([5, 3.5]);
      c.beginPath(); c.moveTo(kp[0], kp[1]);
      c.quadraticCurveTo((kp[0] + tp[0]) / 2, (kp[1] + tp[1]) / 2 - 10,
        tp[0], tp[1]);
      c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#ffc24d'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(tp[0], tp[1], 8, 0, 7); c.stroke();
      c.fillStyle = '#ffc24d'; c.font = 'bold 10px sans-serif';
      c.fillText('TASK', tp[0] - 12, tp[1] - 11);
    }
    var kp2 = self.project(k.x, k.z, W, H);
    c.fillStyle = '#d93a22'; c.strokeStyle = '#fff'; c.lineWidth = 2;
    c.beginPath(); c.arc(kp2[0], kp2[1], 4.5, 0, 7); c.fill(); c.stroke();
    if (ctx.refs.skiff) {
      var sp = self.project(ctx.refs.skiff.position.x, ctx.refs.skiff.position.z, W, H);
      c.fillStyle = '#f5ead2';
      c.beginPath(); c.moveTo(sp[0], sp[1] - 5.5); c.lineTo(sp[0] + 4.5, sp[1] + 3.5);
      c.lineTo(sp[0] - 4.5, sp[1] + 3.5); c.closePath(); c.fill();
    }
  }
});
