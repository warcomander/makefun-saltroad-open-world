// Instanced pine forests on every island: density without draw calls.
SR.register('pine-forests', {
  build: function (ctx) {
    var d = SR.get('world-data'), rng = SR.get('rng-seeded').make(4242);
    var spots = [];
    d.ISLANDS.forEach(function (isl) {
      for (var i = 0; i < 46; i++) {
        var a = rng() * Math.PI * 2, r = isl.r * (0.25 + rng() * 0.68);
        var x = isl.x + Math.cos(a) * r, z = isl.z + Math.sin(a) * r;
        var h = d.heightAt(x, z);
        var clear = SR.dist2d(x, z, isl.x, isl.z) > 7.5;
        d.CROSSINGS.forEach(function (c) {
          var a = d.island(c.a), b = d.island(c.b);
          var vx = b.x - a.x, vz = b.z - a.z;
          var t = SR.clamp(((x - a.x) * vx + (z - a.z) * vz) / (vx * vx + vz * vz), 0, 1);
          if (SR.dist2d(x, z, a.x + vx * t, a.z + vz * t) < 7) clear = false;
        });
        if (h > 1.0 && clear) spots.push([x, h, z, 1.15 + rng() * 1.15]);
      }
    });
    var trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.2, 1.1, 6),
      SR.get('palette-materials').mat(0x5d4028), spots.length);
    var crown = new THREE.InstancedMesh(new THREE.ConeGeometry(1.05, 3.1, 7),
      SR.get('palette-materials').mat(0x1f5c36), spots.length);
    var crown2 = new THREE.InstancedMesh(new THREE.ConeGeometry(0.72, 2.2, 7),
      SR.get('palette-materials').mat(0x2c7a42), spots.length);
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
        e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    spots.forEach(function (s, i) {
      e.set(0, i * 1.7, 0); q.setFromEuler(e);
      v.set(s[0], s[1] + 0.5 * s[3], s[2]); sc.set(s[3], s[3], s[3]);
      m.compose(v, q, sc); trunk.setMatrixAt(i, m);
      v.y = s[1] + (1.1 + 1.45) * s[3]; m.compose(v, q, sc); crown.setMatrixAt(i, m);
      v.y = s[1] + (1.1 + 2.9) * s[3]; m.compose(v, q, sc); crown2.setMatrixAt(i, m);
    });
    crown.castShadow = true;
    ctx.scene.add(trunk); ctx.scene.add(crown); ctx.scene.add(crown2);
    ctx.refs.treeCount = spots.length;
  }
});
