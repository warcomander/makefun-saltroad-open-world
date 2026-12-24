// Salt flat sparkle fields and amber grass tufts near the shore.
SR.register('salt-flats', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(31337), d = SR.get('world-data');
    var tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.26, 0.8, 5),
      SR.get('palette-materials').mat(0xc98f3a), 220);
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
        e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    var placed = 0, guard = 0;
    while (placed < 220 && guard++ < 6000) {
      var isl = d.ISLANDS[Math.floor(rng() * d.ISLANDS.length)];
      var a = rng() * Math.PI * 2, r = isl.r * (0.45 + rng() * 0.55);
      var x = isl.x + Math.cos(a) * r, z = isl.z + Math.sin(a) * r;
      var h = d.heightAt(x, z);
      if (h < 0.55 || h > 2.4) continue;
      var s = 0.7 + rng() * 0.8;
      e.set((rng() - 0.5) * 0.35, rng() * 3, (rng() - 0.5) * 0.35); q.setFromEuler(e);
      v.set(x, h + 0.45 * s, z); sc.set(s, s, s);
      m.compose(v, q, sc); tufts.setMatrixAt(placed++, m);
    }
    tufts.count = placed;
    ctx.scene.add(tufts);
  }
});
