// Debrief: traced route on the map, grade, what the tide learned,
// refit 1-of-3. One sheet at the right edge; the world stays visible.
SR.register('debrief-panel', {
  build: function (ctx) {
    var ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'debrief-overlay';
    ov.style.background = 'rgba(10,18,30,0.18)';
    ov.innerHTML = '<div class="sheet" id="debrief-sheet">' +
      '<div class="kicker">DELIVERY DEBRIEF</div>' +
      '<div id="debrief-head"></div>' +
      '<canvas id="debrief-map" width="264" height="100"></canvas>' +
      '<div class="meta" id="debrief-note"></div>' +
      '<div class="kicker" style="margin-top:10px">REFIT 1 OF 3 — EVERY GAIN HAS A WEAKNESS</div>' +
      '<div class="cards" id="debrief-refit"></div>' +
      '<button class="big" id="debrief-next">Next contract (B)</button></div>';
    document.body.appendChild(ov); ctx.refs.debriefOverlay = ov;
    ov.querySelector('#debrief-next').addEventListener('click', function () {
      ov.classList.remove('open');
      SR.get('mission-board-cards').open(ctx);
    });
  },
  show: function (ctx) {
    var st = ctx.state, ov = ctx.refs.debriefOverlay;
    var grade = st.grade || SR.get('grade-scoring').grade(st);
    ov.querySelector('#debrief-head').innerHTML =
      '<span class="grade">' + grade.score + ' / 100 · ' + grade.band + '</span>' +
      '<div class="meta">' + (st.task ? st.task.name : 'Village') +
      ' lit &middot; ' + st.delivered.length + '/6 villages &middot; salvage ' +
      st.salvage + ' &middot; hull ' + Math.round(st.hull) + '</div>';
    var cv = ov.querySelector('#debrief-map'), c = cv.getContext('2d');
    var d = SR.get('world-data'), mm = SR.get('minimap-matches-world');
    c.fillStyle = '#175d73'; c.fillRect(0, 0, cv.width, cv.height);
    d.CROSSINGS.forEach(function (cr) {
      var a = d.island(cr.a), b = d.island(cr.b);
      var pa = mm.project(a.x, a.z, cv.width, cv.height);
      var pb = mm.project(b.x, b.z, cv.width, cv.height);
      c.strokeStyle = '#e8d5a8'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.stroke();
    });
    var districts = SR.get('district-registry');
    d.ISLANDS.forEach(function (isl) {
      mm.islandShape(c, isl, cv.width, cv.height, mm);
      c.fillStyle = '#e8c98f'; c.fill();
      c.save(); c.clip();
      var p = mm.project(isl.x, isl.z, cv.width, cv.height);
      c.fillStyle = districts.ofIsland(isl.id).tint;
      c.globalAlpha = 0.6; c.beginPath();
      c.ellipse(p[0], p[1], isl.r * 1.35, isl.r * 1.2, 0, 0, 7); c.fill();
      c.globalAlpha = 1; c.restore();
    });
    var trace = st.routeTrace.length > 1 ? st.routeTrace
      : [[-42, 26], [-16, 8], [8, -6], [38, -26]];
    c.strokeStyle = '#ffc24d'; c.lineWidth = 4; c.beginPath();
    trace.forEach(function (p, i) {
      var q = mm.project(p[0], p[1], cv.width, cv.height);
      if (i === 0) c.moveTo(q[0], q[1]); else c.lineTo(q[0], q[1]);
    });
    c.stroke();
    trace.forEach(function (p) {
      var q = mm.project(p[0], p[1], cv.width, cv.height);
      c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(q[0], q[1], 3.5, 0, 7); c.fill();
    });
    ov.querySelector('#debrief-note').textContent =
      'What the tide learned: ' + (st.ledger[st.ledger.length - 1] ||
      'the road home floods when you drain ahead') +
      '. Landmarks ' + st.found + '/36. ' +
      SR.get('villager-roster-36').waiting(st).length +
      ' of 36 villagers still wait; 24 contracts on the board. Storm in ' +
      (3 - st.day + 1) + ' days.';
    SR.get('refit-cards').render(ctx, ov.querySelector('#debrief-refit'));
    ov.classList.add('open');
  }
});
