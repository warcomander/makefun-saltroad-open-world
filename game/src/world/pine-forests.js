// Instanced mangrove/palm canopy on every island: flattened leaf
// blobs on trunks with root cones, right down to the shoreline.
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
          if (SR.dist2d(x, z, a.x + vx * t, a.z + vz * t) < 9.5) clear = false;
        });
        if (h > 0.35 && clear) spots.push([x, h, z, 0.9 + rng() * 0.8]);
      }
    });
    var trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.42, 2.4, 6),
      SR.get('palette-materials').mat(0x5d4028), spots.length);
    var crown = new THREE.InstancedMesh(new THREE.SphereGeometry(1.8, 9, 7),
      SR.get('palette-materials').mat(0x0a5c28), spots.length);
    var crown2 = new THREE.InstancedMesh(new THREE.SphereGeometry(1.1, 9, 7),
      SR.get('palette-materials').mat(0x128a34), spots.length);
    var roots = new THREE.InstancedMesh(new THREE.ConeGeometry(0.85, 1.5, 7),
      SR.get('palette-materials').mat(0x4a5a34), spots.length);
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
        e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    spots.forEach(function (s, i) {
      e.set(0, i * 1.7, 0); q.setFromEuler(e);
      v.set(s[0], s[1] + 1.1 * s[3], s[2]); sc.set(s[3], s[3], s[3]);
      m.compose(v, q, sc); trunk.setMatrixAt(i, m);
      v.y = s[1] + 0.45 * s[3]; m.compose(v, q, sc); roots.setMatrixAt(i, m);
      sc.set(s[3], s[3] * 0.58, s[3]);
      v.y = s[1] + 3.1 * s[3]; m.compose(v, q, sc); crown.setMatrixAt(i, m);
      v.x = s[0] + 0.7 * s[3]; v.y = s[1] + 3.9 * s[3];
      m.compose(v, q, sc); crown2.setMatrixAt(i, m);
    });
    crown.castShadow = true;
    ctx.scene.add(trunk); ctx.scene.add(crown); ctx.scene.add(crown2); ctx.scene.add(roots);
    ctx.refs.treeCount = spots.length;
  }
});
