// Fern and banana-leaf tufts along the banks, plus firefly points
// drifting over the water — monsoon-delta ground cover, readable
// green texture instead of empty mud.
SR.register('salt-flats', {
  build: function (ctx) {
    var rng = SR.get('rng-seeded').make(31337), d = SR.get('world-data');
    var tufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.55, 1.5, 6),
      SR.get('palette-materials').mat(0x128a34), 220);
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
        e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    var placed = 0, guard = 0;
    while (placed < 220 && guard++ < 6000) {
      var isl = d.ISLANDS[Math.floor(rng() * d.ISLANDS.length)];
      var a = rng() * Math.PI * 2, r = isl.r * (0.45 + rng() * 0.6);
      var x = isl.x + Math.cos(a) * r, z = isl.z + Math.sin(a) * r;
      var h = d.heightAt(x, z);
      if (h < 0.3 || h > 2.6) continue;
      var s = 0.8 + rng() * 1.0;
      e.set((rng() - 0.5) * 0.45, rng() * 3, (rng() - 0.5) * 0.45); q.setFromEuler(e);
      v.set(x, h + 0.65 * s, z); sc.set(s, s, s * 0.45);
      m.compose(v, q, sc); tufts.setMatrixAt(placed++, m);
    }
    tufts.count = placed;
    ctx.scene.add(tufts);
    // fireflies: gold points hovering over banks and water
    var pts = [];
    for (var i = 0; i < 260; i++) {
      var fi = d.ISLANDS[Math.floor(rng() * d.ISLANDS.length)];
      var fa = rng() * Math.PI * 2, fr = fi.r * (0.5 + rng() * 0.9);
      pts.push(fi.x + Math.cos(fa) * fr, 1.2 + rng() * 4.5, fi.z + Math.sin(fa) * fr);
    }
    var fgeo = new THREE.BufferGeometry();
    fgeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    var flies = new THREE.Points(fgeo, new THREE.PointsMaterial({
      color: 0xffd97a, size: 0.55, transparent: true, opacity: 0.85 }));
    ctx.scene.add(flies); ctx.refs.fireflies = flies;
  },
  update: function (ctx, t) {
    if (ctx.refs.fireflies)
      ctx.refs.fireflies.material.opacity = 0.55 + Math.sin(t * 2.6) * 0.35;
  }
});
