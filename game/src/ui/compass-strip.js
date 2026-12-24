// Compass strip + destination marker: a thin heading tape under the
// banner with cardinal ticks and a gold diamond for the task village,
// plus a distance pill (LANTERN HEAD · 340m). Orientation at a glance,
// the way the middle pack frames it — without eating the frame.
SR.register('compass-strip', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'compass'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.compass = el;
    var pill = document.createElement('div');
    pill.id = 'dest-pill'; pill.className = 'panel';
    ctx.hud.appendChild(pill); ctx.refs.destPill = pill;
    this.refresh(ctx);
  },
  refresh: function (ctx) {
    var el = ctx.refs.compass, pill = ctx.refs.destPill;
    if (!el || !pill) return;
    var d = SR.get('world-data'), task = ctx.state.task;
    var k = ctx.refs.keeper ? ctx.refs.keeper.position : { x: -42, z: 26 };
    // Camera heading: direction the lens faces, in world bearing.
    var camDir = new THREE.Vector3();
    ctx.camera.getWorldDirection(camDir);
    var camBearing = Math.atan2(camDir.x, -camDir.z);
    var marks = [['N', 0], ['NE', Math.PI / 4], ['E', Math.PI / 2],
                 ['SE', 3 * Math.PI / 4], ['S', Math.PI],
                 ['SW', -3 * Math.PI / 4], ['W', -Math.PI / 2],
                 ['NW', -Math.PI / 4]];
    var html = '';
    marks.forEach(function (m) {
      var rel = m[1] - camBearing;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      if (Math.abs(rel) > 1.25) return;
      var left = 50 + rel / 1.25 * 48;
      html += '<span class="tick" style="left:' + left + '%">' + m[0] + '</span>';
    });
    html += '<span class="needle">&#9660;</span>';
    if (task && ctx.state.delivered.indexOf(task.id) < 0) {
      var isl = d.island(task.island);
      var bearing = Math.atan2(isl.x - k.x, -(isl.z - k.z));
      var rel2 = bearing - camBearing;
      while (rel2 > Math.PI) rel2 -= Math.PI * 2;
      while (rel2 < -Math.PI) rel2 += Math.PI * 2;
      var clamped = SR.clamp(rel2, -1.22, 1.22);
      var left2 = 50 + clamped / 1.25 * 48;
      html += '<span class="dest" style="left:' + left2 + '%">&#9670;</span>';
      var metres = Math.round(SR.dist2d(k.x, k.z, isl.x, isl.z) * 10 / 10) * 10;
      pill.innerHTML = '&#9670; ' + task.name.toUpperCase() + ' &middot; ' +
        metres + 'm';
      pill.style.display = 'block';
    } else {
      pill.style.display = 'none';
    }
    el.innerHTML = html;
  }
});
