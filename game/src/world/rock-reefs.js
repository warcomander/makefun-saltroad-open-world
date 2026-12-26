// Mangrove root knees + mud rocks in the shallows: readable water.
SR.register('rock-reefs', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(777), d = SR.get('world-data');
    var rocks = new THREE.InstancedMesh(new THREE.ConeGeometry(0.55, 2.0, 7),
      SR.get('palette-materials').mat(0x4a5a34), 130);
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
        e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    var placed = 0, guard = 0;
    while (placed < 130 && guard++ < 3000) {
      var x = (rng() - 0.5) * 210, z = (rng() - 0.5) * 210;
      var h = d.heightAt(x, z);
      if (h > 0.9 || h < -2.2) continue;
      var s = 0.4 + rng() * 1.05;
      e.set((rng() - 0.5) * 0.5, rng() * 3, (rng() - 0.5) * 0.5); q.setFromEuler(e);
      v.set(x, Math.max(h, -0.4) + s * 0.35, z); sc.set(s, s * 0.75, s);
      m.compose(v, q, sc); rocks.setMatrixAt(placed++, m);
    }
    rocks.count = placed; rocks.castShadow = true;
    ctx.scene.add(rocks);
  }
});
