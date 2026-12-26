// Six delta villages, each under a giant banyan lantern tree: thick
// root-flared trunk, layered green canopy hung with glowing lanterns,
// a fat light beam, stilt houses with thatch roofs below. The task
// destinations, pulling you forward — no striped lighthouse remains.
SR.register('lighthouse-villages', {
  build: function (ctx) {
    var d = SR.get('world-data'), g = SR.get('geometry-helpers');
    d.VILLAGES.forEach(function (v, vi) {
      var isl = d.island(v.island), baseY = d.heightAt(isl.x, isl.z);
      var grp = new THREE.Group(); grp.position.set(isl.x, baseY - 0.4, isl.z);
      var tall = v.id === 'v-lantern' ? 16.5 : 12;
      // root flares + trunk
      for (var r = 0; r < 6; r++) {
        var ra = r / 6 * Math.PI * 2;
        var root = g.cone(0.85, 4.6, 0x4a3524, Math.cos(ra) * 1.9, 1.7, Math.sin(ra) * 1.9, 7);
        root.rotation.z = Math.cos(ra) * 0.5; root.rotation.x = -Math.sin(ra) * 0.5;
        grp.add(root);
      }
      grp.add(g.cyl(1.35, 2.3, tall, 0x5d4028, 0, tall / 2, 0, 10));
      grp.add(g.cyl(0.8, 1.35, tall * 0.4, 0x6b4a2f, 0.9, tall * 0.82, 0.4, 8));
      // layered canopy: flattened spheres, deep + light green
      var cr = v.id === 'v-lantern' ? 7.6 : 5.8;
      [[0, tall + 2.6, 0, cr, 0x0a5c28], [-cr * 0.55, tall + 1.2, 1.2, cr * 0.62, 0x0e6e30],
       [cr * 0.55, tall + 1.5, -1, cr * 0.66, 0x128a34], [0.6, tall + 4.4, -0.6, cr * 0.55, 0x128a34],
       [-1.4, tall + 0.4, -cr * 0.5, cr * 0.5, 0x0a5c28]].forEach(function (c) {
        var blob = g.ball(c[3], c[4], c[0], c[1], c[2]);
        blob.scale.y = 0.52; blob.castShadow = true; grp.add(blob);
      });
      // hanging lanterns around the canopy rim + one great heart lantern
      for (var li = 0; li < 10; li++) {
        var la = li / 10 * Math.PI * 2 + vi;
        var lx = Math.cos(la) * cr * 0.92, lz = Math.sin(la) * cr * 0.92;
        grp.add(g.cyl(0.045, 0.045, 1.7, 0x2c3440, lx, tall + 0.9, lz, 5));
        grp.add(g.ball(0.52, 0xffb03a, lx, tall - 0.1, lz, 1.5));
      }
      var heart = g.ball(1.25, 0xffb84d, 0, tall - 1.6, 2.2, 1.6); grp.add(heart);
      grp.add(g.cone(1.5, 0.9, 0xc9a24d, 0, tall - 0.2, 2.2, 9));
      var beam = new THREE.Mesh(new THREE.ConeGeometry(4.6, 30, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffd97a, transparent: true,
          opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }));
      beam.position.set(13, tall - 0.6, 0); beam.rotation.z = Math.PI / 2.15;
      grp.add(beam); (ctx.refs.beams = ctx.refs.beams || []).push(beam);
      // stilt houses: bamboo walls, wide thatch roof, warm windows
      var rng = SR.get('rng-seeded').make(100 + vi * 17);
      for (var h = 0; h < 7; h++) {
        var ang = rng() * Math.PI * 2, rad = 5.5 + rng() * 6;
        var hx = Math.cos(ang) * rad, hz = Math.sin(ang) * rad;
        var hy = d.heightAt(isl.x + hx, isl.z + hz) - baseY;
        var house = new THREE.Group(); house.position.set(hx, hy, hz);
        house.rotation.y = rng() * Math.PI;
        house.scale.setScalar(1.4);
        [[-1, -0.8], [1, -0.8], [-1, 0.8], [1, 0.8]].forEach(function (p) {
          house.add(g.cyl(0.11, 0.13, 1.7, 0x5d4028, p[0], 0.35, p[1], 6));
        });
        house.add(g.box(2.5, 1.6, 2.1, [0xb98a5a, 0x9a6a3a, 0xc9a24d, 0x8a5a2a][h % 4], 0, 1.95, 0));
        var roof = g.cone(2.7, 1.5, 0x7a4a16, 0, 3.45, 0, 4);
        roof.rotation.y = Math.PI / 4; roof.scale.z = 0.82; house.add(roof);
        house.add(g.box(0.5, 0.6, 0.1, 0xffd97a, 0.55, 2.0, 1.07));
        house.add(g.box(0.5, 0.6, 0.1, 0xffc24d, -0.55, 2.0, 1.07));
        grp.add(house);
      }
      ctx.scene.add(grp);
    });
  },
  update: function (ctx, t) {
    (ctx.refs.beams || []).forEach(function (b, i) {
      b.rotation.y = Math.sin(t * 0.25 + i * 1.7) * 0.9;
    });
  }
});
