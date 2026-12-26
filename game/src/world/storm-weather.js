// Storm weather: slanted rain streaks + the sluice flood wave (teal
// wall, white crest, spray) that bursts through an opened gate and
// floods the road home. Hidden until the storm staging calls it, so
// the sluice shot reads as weather, not just a darker sky.
SR.register('storm-weather', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(4242);
    var pts = [];
    for (var i = 0; i < 900; i++) {
      var x = (rng() - 0.5) * 130, y = rng() * 34, z = (rng() - 0.5) * 130;
      pts.push(x, y, z, x - 0.55, y - 2.3, z + 0.18);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    var rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color: 0xcfe8ee, transparent: true, opacity: 0.55 }));
    rain.visible = false; ctx.scene.add(rain); ctx.refs.rain = rain;
    // flood wave: one reusable group, parked at a gate when shown
    var g = SR.get('geometry-helpers');
    var wave = new THREE.Group();
    var wall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 3.6, 1.1),
      new THREE.MeshPhongMaterial({ color: 0x0e7d99, transparent: true,
        opacity: 0.92, shininess: 80, specular: 0xbfe8ee }));
    wall.position.y = 1.7; wall.rotation.x = -0.32; wave.add(wall);
    var lip = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 10.5, 10),
      new THREE.MeshPhongMaterial({ color: 0xeaf6f4, shininess: 60 }));
    lip.rotation.z = Math.PI / 2; lip.position.set(0, 3.55, 0.55); wave.add(lip);
    for (var s = 0; s < 26; s++) {
      var bx = -5 + rng() * 10;
      var spray = g.ball(0.32 + rng() * 0.55, 0xf4fbfb, bx,
        3.4 + rng() * 2.2, 0.8 + rng() * 1.8, 0.25);
      wave.add(spray);
      var foam = g.ball(0.7 + rng() * 0.9, 0xeaf6f4, bx,
        0.35, 2.2 + rng() * 4.5, 0.1);
      foam.scale.y = 0.32; wave.add(foam);
    }
    wave.visible = false; ctx.scene.add(wave); ctx.refs.floodWave = wave;
  },
  showStorm: function (ctx, cx, cz) {
    if (ctx.refs.rain) {
      ctx.refs.rain.visible = true;
      ctx.refs.rain.position.set(cx, 0, cz);
    }
  },
  showWave: function (ctx, sluiceId) {
    var s = (ctx.refs.sluices || {})[sluiceId];
    if (!s || !ctx.refs.floodWave) return;
    var w = ctx.refs.floodWave;
    w.visible = true;
    w.position.set(s.x + 3.2, 0.85, s.z + 3.8);
    w.rotation.y = s.group.rotation.y;
    w.scale.set(1.3, 1.25, 1.3);
    // foam rush under the wave, gate board fully raised
    s.foam.visible = true; s.foam.scale.set(1.7, 1.9, 1);
    s.board.position.y = 4.1;
  },
  update: function (ctx, t) {
    if (ctx.refs.rain && ctx.refs.rain.visible) {
      ctx.refs.rain.position.y = -((t * 14) % 6);
    }
    if (ctx.refs.floodWave && ctx.refs.floodWave.visible) {
      ctx.refs.floodWave.position.y = 0.85 + Math.sin(t * 3.1) * 0.14;
    }
  }
});
