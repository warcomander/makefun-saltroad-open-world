// Atlas: full map that matches the world + the 288-route matrix.
SR.register('atlas-map', {
  build: function (ctx) {
    var ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'atlas-overlay';
    ov.innerHTML = '<div class="sheet" id="atlas-sheet">' +
      '<div class="kicker">TIDE ATLAS &middot; MAP = THE WORLD</div>' +
      '<h2>288 routes &middot; 24 contracts &middot; 6 districts &middot; 36 landmarks</h2>' +
      '<canvas id="atlas-canvas" width="900" height="430"></canvas>' +
      '<div class="meta" id="atlas-note"></div>' +
      '<button class="big" id="atlas-close">Back to the road (T)</button></div>';
    document.body.appendChild(ov); ctx.refs.atlasOverlay = ov;
    ov.querySelector('#atlas-close').addEventListener('click', function () {
      ov.classList.remove('open');
    });
  },
  draw: function (ctx) {
    var cv = ctx.refs.atlasOverlay.querySelector('#atlas-canvas');
    var c = cv.getContext('2d'), W = cv.width, H = cv.height;
    var d = SR.get('world-data'), mm = SR.get('minimap-matches-world');
    c.fillStyle = '#175d73'; c.fillRect(0, 0, W * 0.58, H);
    d.CROSSINGS.forEach(function (cr) {
      var a = d.island(cr.a), b = d.island(cr.b);
      var pa = mm.project(a.x, a.z, W * 0.58, H), pb = mm.project(b.x, b.z, W * 0.58, H);
      c.strokeStyle = '#e8d5a8'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.stroke();
    });
    d.ISLANDS.forEach(function (isl) {
      var p = mm.project(isl.x, isl.z, W * 0.58, H);
      c.fillStyle = '#5d9c52'; c.beginPath();
      c.ellipse(p[0], p[1], isl.r * 2.4, isl.r * 2.1, 0, 0, 7); c.fill();
      c.fillStyle = '#26313d'; c.font = 'bold 13px sans-serif';
      c.fillText(isl.name, p[0] - 30, p[1] + 4);
    });
    // route matrix cells: 12 x 24 = 288
    var routes = ctx.routes, x0 = W * 0.6, cellW = (W * 0.39) / 24, cellH = (H - 30) / 12;
    c.fillStyle = '#26313d'; c.font = 'bold 14px sans-serif';
    c.fillText('288 ROUTES (dry = gold, flooded = teal)', x0, 18);
    routes.forEach(function (r, i) {
      var col = i % 24, row = Math.floor(i / 24);
      c.fillStyle = r.dry ? '#e8b34d' : '#2e8aa0';
      c.fillRect(x0 + col * cellW + 1, 28 + row * cellH + 1, cellW - 2, cellH - 2);
    });
    var best = SR.get('route-matrix-288').best(routes);
    ctx.refs.atlasOverlay.querySelector('#atlas-note').textContent =
      'Fastest safe route now: ' + best.crossing + ', ' + best.minutes +
      ' min, risk ' + best.risk + '%, salvage ' + best.salvage +
      '. Draining any sluice floods the road home — plan the way back.';
  },
  toggle: function (ctx) {
    this.draw(ctx);
    ctx.refs.atlasOverlay.classList.toggle('open');
  }
});
