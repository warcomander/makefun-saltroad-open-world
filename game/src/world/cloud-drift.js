// Layered sunset clouds in a full ring around the world (cream,
// pink, purple bands at three heights), so every camera direction
// has a living sky instead of a flat peach wash.
SR.register('cloud-drift', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(99);
    ctx.refs.clouds = [];
    var palette = [0xf7d9a8, 0xf2a65c, 0xe88a7a, 0xc97ab0, 0xffe3b3];
    for (var i = 0; i < 40; i++) {
      var grp = new THREE.Group();
      var mat = new THREE.MeshLambertMaterial({
        color: palette[i % palette.length], transparent: true, opacity: 0.94 });
      mat.fog = false;
      var puffs = 5 + (i % 3);
      for (var p = 0; p < puffs; p++) {
        var puff = new THREE.Mesh(
          new THREE.SphereGeometry(4.6 - Math.abs(p - puffs / 2) * 0.7, 10, 7), mat);
        puff.position.set(p * 4.6 - puffs * 2.3, (p % 2) * 1.1 - 0.5, (rng() - 0.5) * 4);
        puff.scale.y = 0.5; grp.add(puff);
      }
      var ang = i / 30 * Math.PI * 2 + rng() * 0.16;
      var rad = 150 + rng() * 85;
      grp.position.set(Math.cos(ang) * rad, 30 + (i % 3) * 13 + rng() * 8,
        Math.sin(ang) * rad);
      grp.rotation.y = -ang + Math.PI / 2;
      grp.userData = { ang: ang, rad: rad, y: grp.position.y, speed: 0.0016 + rng() * 0.0012 };
      ctx.scene.add(grp); ctx.refs.clouds.push(grp);
    }
  },
  update: function (ctx, t) {
    (ctx.refs.clouds || []).forEach(function (c) {
      var u = c.userData, a = u.ang + t * u.speed;
      c.position.set(Math.cos(a) * u.rad, u.y + Math.sin(t * 0.12 + u.ang * 3) * 0.7,
        Math.sin(a) * u.rad);
      c.rotation.y = -a + Math.PI / 2;
    });
  }
});
