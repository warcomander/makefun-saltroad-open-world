// Distant horizon layer: purple island silhouettes and far sail
// ships in a full ring, so every shot direction ends in layered
// depth instead of empty sea and flat sky.
SR.register('horizon-layer', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(2026);
    var silMat = new THREE.MeshBasicMaterial({ color: 0x14453c, fog: false });
    var silMat2 = new THREE.MeshBasicMaterial({ color: 0x1d5c46, fog: false });
    for (var i = 0; i < 14; i++) {
      var ang = i / 14 * Math.PI * 2 + rng() * 0.25;
      var rad = 195 + rng() * 55, h = 24 + rng() * 32, r = 28 + rng() * 32;
      var isl = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7),
        i % 2 ? silMat : silMat2);
      isl.position.set(Math.cos(ang) * rad, h / 2 - 4, Math.sin(ang) * rad);
      isl.scale.z = 0.55; isl.rotation.y = rng() * 3;
      ctx.scene.add(isl);
      if (i % 3 === 0) {
        var beacon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0xffd97a, fog: false }));
        beacon.position.set(isl.position.x, h - 2.5, isl.position.z);
        ctx.scene.add(beacon);
      }
    }
    // far longboats: dark hull + thatch canopy silhouettes
    ctx.refs.farShips = [];
    for (var s = 0; s < 7; s++) {
      var ship = new THREE.Group();
      var hull = new THREE.Mesh(new THREE.BoxGeometry(9, 1.6, 2.2),
        new THREE.MeshBasicMaterial({ color: 0x3d3049, fog: false }));
      hull.position.y = 0.8; ship.add(hull);
      var canopy = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 6.5, 9, 1, false, 0, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xc9a24d, fog: false, side: THREE.DoubleSide }));
      canopy.rotation.z = Math.PI / 2; canopy.rotation.y = Math.PI / 2;
      canopy.position.y = 1.7; ship.add(canopy);
      var lampB = new THREE.Mesh(new THREE.SphereGeometry(0.8, 8, 6),
        new THREE.MeshBasicMaterial({ color: 0xffd97a, fog: false }));
      lampB.position.set(4.6, 2.6, 0); ship.add(lampB);
      var a2 = s / 7 * Math.PI * 2 + 0.5 + rng() * 0.3;
      var r2 = 155 + rng() * 40;
      ship.position.set(Math.cos(a2) * r2, 0, Math.sin(a2) * r2);
      ship.rotation.y = -a2 + Math.PI / 2;
      ship.userData = { ang: a2, rad: r2, speed: 0.0011 + rng() * 0.0009 };
      ctx.scene.add(ship); ctx.refs.farShips.push(ship);
    }
  },
  update: function (ctx, t) {
    (ctx.refs.farShips || []).forEach(function (ship) {
      var u = ship.userData, a = u.ang + t * u.speed;
      ship.position.set(Math.cos(a) * u.rad, Math.sin(t * 0.8 + u.ang * 5) * 0.35,
        Math.sin(a) * u.rad);
      ship.rotation.y = -a + Math.PI / 2;
    });
  }
});
