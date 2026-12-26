// Egret flocks as dark silhouettes against the sunset, circling the
// banyan lantern trees on every side of the world: life in the sky layer.
SR.register('bird-flocks', {
  build: function (ctx) {
    ctx.refs.birds = [];
    var mat = SR.get('palette-materials').mat(0x14202e);
    var centres = [[-16, 8], [38, -26], [8, -6], [2, 30], [-30, -26], [44, 16], [-42, 26], [58, -52]];
    for (var i = 0; i < 30; i++) {
      var bird = new THREE.Group();
      var body = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.35, 6), mat);
      body.rotation.x = Math.PI / 2; bird.add(body);
      var wl = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.09, 0.62), mat);
      wl.position.x = -1.3; bird.add(wl);
      var wr = wl.clone(); wr.position.x = 1.3; bird.add(wr);
      bird.scale.setScalar(2.05);
      var c = centres[i % centres.length];
      bird.userData = { wl: wl, wr: wr, phase: i * 1.37,
        cx: c[0], cz: c[1], r: 12 + (i % 5) * 4, h: 15 + (i % 4) * 2.6 };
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
