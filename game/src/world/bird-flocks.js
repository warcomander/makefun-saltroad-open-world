// Gull flocks as dark silhouettes against the sunset, circling the
// lighthouses on every side of the world: life in the sky layer.
SR.register('bird-flocks', {
  build: function (ctx) {
    ctx.refs.birds = [];
    var mat = SR.get('palette-materials').mat(0x26313d);
    var centres = [[-16, 8], [38, -26], [8, -6], [2, 30], [-30, -26], [44, 16]];
    for (var i = 0; i < 30; i++) {
      var bird = new THREE.Group();
      var body = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.35, 6), mat);
      body.rotation.x = Math.PI / 2; bird.add(body);
      var wl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 0.5), mat);
      wl.position.x = -1.0; bird.add(wl);
      var wr = wl.clone(); wr.position.x = 1.0; bird.add(wr);
      bird.scale.setScalar(1.55);
      var c = centres[i % centres.length];
      bird.userData = { wl: wl, wr: wr, phase: i * 1.37,
        cx: c[0], cz: c[1], r: 13 + (i % 5) * 4, h: 19 + (i % 4) * 3 };
      ctx.scene.add(bird); ctx.refs.birds.push(bird);
    }
  },
  update: function (ctx, t) {
    (ctx.refs.birds || []).forEach(function (b) {
      var u = b.userData, a = t * 0.22 + u.phase;
      b.position.set(u.cx + Math.cos(a) * u.r, u.h + Math.sin(t * 0.9 + u.phase) * 0.9,
        u.cz + Math.sin(a) * u.r);
      b.rotation.y = -a;
      var flap = Math.sin(t * 7 + u.phase) * 0.55;
      u.wl.rotation.z = flap; u.wr.rotation.z = -flap;
    });
  }
});
