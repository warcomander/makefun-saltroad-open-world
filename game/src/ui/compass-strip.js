// Compass strip: a thin heading tape under the banner with cardinal
// ticks (N/NE/E...) and a gold diamond for the task village, above
// the destination distance pill. Orientation at a glance, the way
// the middle pack frames it — without eating the frame.
SR.register('compass-strip', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'compass'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.compass = el;
    this.refresh(ctx);
  },
  refresh: function (ctx) {
    var el = ctx.refs.compass;
    if (!el) return;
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
    function rel(bearing) {
      var r = bearing - camBearing;
      while (r > Math.PI) r -= Math.PI * 2;
      while (r < -Math.PI) r += Math.PI * 2;
      return r;
    }
    var html = '';
    marks.forEach(function (m) {
      var r = rel(m[1]);
      if (Math.abs(r) > 1.25) return;
      var left = 50 + r / 1.25 * 48;
      html += '<span class="tick" style="left:' + left + '%">' + m[0] + '</span>';
    });
    html += '<span class="needle">&#9660;</span>';
    if (task) {
      var isl = d.island(task.island);
      var bearing = Math.atan2(isl.x - k.x, -(isl.z - k.z));
      var clamped = SR.clamp(rel(bearing), -1.22, 1.22);
      var left2 = 50 + clamped / 1.25 * 48;
      html += '<span class="dest" style="left:' + left2 + '%">&#9670;</span>';
    }
    el.innerHTML = html;
  }
});
