// Six lighthouse villages: striped tower, lit lamp room, houses with
// warm windows, a dock. The task destinations, pulling you forward.
SR.register('lighthouse-villages', {
  build: function (ctx) {
    var d = SR.get('world-data'), g = SR.get('geometry-helpers');
    d.VILLAGES.forEach(function (v, vi) {
      var isl = d.island(v.island), baseY = d.heightAt(isl.x, isl.z);
      var grp = new THREE.Group(); grp.position.set(isl.x, baseY - 0.4, isl.z);
      var tall = v.id === 'v-lantern' ? 18.8 : 12.5;
      var fat = v.id === 'v-lantern' ? 1.45 : 1.1;
      for (var s = 0; s < 5; s++) {
        grp.add(g.cyl((1.55 - s * 0.16) * fat, (1.7 - s * 0.16) * fat, tall / 5,
          s % 2 ? 0xd93a22 : 0xf5ead2, 0, (s + 0.5) * tall / 5, 0, 12));
      }
      grp.add(g.cyl(1.05 * fat, 1.05 * fat, 1.7, 0x2c3440, 0, tall + 0.8, 0, 10));
      var lamp = g.ball(0.85 * fat, 0xffb84d, 0, tall + 0.8, 0, 1.5); grp.add(lamp);
      grp.add(g.cone(1.5 * fat, 2.0, 0x8c2f1e, 0, tall + 2.6, 0, 10));
      var beam = new THREE.Mesh(new THREE.ConeGeometry(3.2, 26, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffd97a, transparent: true,
          opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }));
      beam.position.set(11, tall + 0.4, 0); beam.rotation.z = Math.PI / 2.15;
      grp.add(beam); (ctx.refs.beams = ctx.refs.beams || []).push(beam);
      var rng = SR.get('rng-seeded').make(100 + vi * 17);
      for (var h = 0; h < 7; h++) {
        var ang = rng() * Math.PI * 2, rad = 4.5 + rng() * 6;
        var hx = Math.cos(ang) * rad, hz = Math.sin(ang) * rad;
        var hy = d.heightAt(isl.x + hx, isl.z + hz) - baseY;
        var house = new THREE.Group(); house.position.set(hx, hy, hz);
        house.rotation.y = rng() * Math.PI;
        house.scale.setScalar(1.35);
        house.add(g.box(2.4, 1.7, 2.0, [0xf2e2c4, 0xe8b48a, 0xcfe0d8, 0xf5ead2][h % 4], 0, 0.85, 0));
        var roof = g.cone(2.0, 1.3, [0xb34a32, 0x8c5a2e, 0x5d7a8c][h % 3], 0, 2.35, 0, 4);
        roof.rotation.y = Math.PI / 4; house.add(roof);
        house.add(g.box(0.5, 0.6, 0.1, 0xffd97a, 0.5, 0.95, 1.02));
        house.add(g.box(0.5, 0.6, 0.1, 0xffc24d, -0.55, 0.95, 1.02));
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
