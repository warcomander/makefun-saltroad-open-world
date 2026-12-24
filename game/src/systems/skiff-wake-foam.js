// Skiff wake: a foam V trailing the stern while sailing, so a still
// frame reads as motion across water. Foam puffs recycle behind the
// hull; bow spray kicks up at the prow. Visible only in sail mode.
SR.register('skiff-wake-foam', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers');
    var grp = new THREE.Group(); ctx.scene.add(grp);
    ctx.refs.wake = grp; ctx.refs.wakePuffs = [];
    for (var i = 0; i < 26; i++) {
      var puff = g.ball(0.55, 0xeaf6f4, 0, 0, 0, 0.25);
      puff.scale.y = 0.22;
      puff.material = puff.material.clone();
      puff.material.transparent = true;
      grp.add(puff); ctx.refs.wakePuffs.push(puff);
    }
    ctx.refs.bowSpray = [];
    for (var j = 0; j < 8; j++) {
      var spray = g.ball(0.34, 0xffffff, 0, 0, 0, 0.4);
      spray.material = spray.material.clone();
      spray.material.transparent = true; spray.material.opacity = 0.85;
      grp.add(spray); ctx.refs.bowSpray.push(spray);
    }
  },
  update: function (ctx, t) {
    var s = ctx.refs.skiff, grp = ctx.refs.wake;
    if (!s || !grp) return;
    var sailing = ctx.state.mode === 'sail';
    grp.visible = sailing;
    if (!sailing) return;
    var yaw = s.rotation.y;
    var fx = Math.sin(yaw), fz = Math.cos(yaw);
    var ss = s.scale.x || 1;
    var px = fz, pz = -fx;
    ctx.refs.wakePuffs.forEach(function (puff, i) {
      // Thin foam V: small flat puffs hugging the water, widening
      // slowly astern and fading — never a white blob raft.
      var back = (3.6 + i * 0.72) * ss;
      var spread = (i % 2 ? 1 : -1) * (0.55 + i * 0.13) * ss;
      var wob = Math.sin(t * 3 + i * 1.7) * 0.14;
      puff.position.set(
        s.position.x - fx * back + px * (spread + wob),
        0.4,
        s.position.z - fz * back + pz * (spread + wob));
      var sc = 0.42 + i * 0.05;
      puff.scale.set(sc, 0.16, sc * 0.7);
      puff.material.opacity = Math.max(0.04, 0.4 - i * 0.016);
    });
    ctx.refs.bowSpray.forEach(function (spray, j) {
      var side = j % 2 ? 1 : -1;
      var ph = (t * 2.2 + j * 0.37) % 1;
      spray.position.set(
        s.position.x + fx * (5.0 - ph * 1.6) * ss + px * side * (0.8 + ph * 1.3) * ss,
        0.5 + Math.sin(ph * Math.PI) * 0.55,
        s.position.z + fz * (5.0 - ph * 1.6) * ss + pz * side * (0.8 + ph * 1.3) * ss);
      spray.scale.setScalar(0.75);
      spray.material.opacity = 0.75 - ph * 0.6;
    });
  }
});
