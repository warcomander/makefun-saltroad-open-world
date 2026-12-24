// Hero landmarks: whale rib arch, windmill, ember peak, salt pans,
// stone circle, drowned chapel, spires. Silhouettes that pull forward.
SR.register('hero-landmarks', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers'), d = SR.get('world-data');
    // Whale skeleton on Whale Holm: rib arcs + spine + skull
    var whale = new THREE.Group();
    whale.position.set(-37, d.heightAt(-37, -32) - 0.2, -32);
    whale.rotation.y = 0.9;
    whale.scale.setScalar(1.55);
    for (var i = 0; i < 9; i++) {
      var rib = new THREE.Mesh(new THREE.TorusGeometry(4.4 - Math.abs(i - 4) * 0.4, 0.3, 7, 16, Math.PI),
        SR.get('palette-materials').mat(0xf2ead8));
      rib.position.set(-7.2 + i * 1.8, 0.2, 0); rib.rotation.y = Math.PI / 2;
      rib.castShadow = true; whale.add(rib);
    }
    var spine = g.cyl(0.42, 0.42, 17, 0xe8e0cc, 0, 4.15, 0, 7);
    spine.rotation.z = Math.PI / 2; whale.add(spine);
    var skull = g.box(3.8, 1.8, 2.5, 0xf5efdd, 9.9, 1.2, 0); whale.add(skull);
    whale.add(g.box(3.0, 0.55, 1.9, 0xe8e0cc, 10.3, 0.28, 0));
    ctx.scene.add(whale); ctx.refs.whale = whale;
    // Windmill on Mill Holm, sails turning
    var mill = new THREE.Group();
    mill.position.set(2, d.heightAt(2, 30) - 0.3, 30);
    mill.add(g.cyl(1.6, 2.4, 8.5, 0xf2e2c4, 0, 4.25, 0, 10));
    mill.add(g.cone(2.3, 2.4, 0xb34a32, 0, 9.6, 0, 10));
    var sails = new THREE.Group(); sails.position.set(0, 7.6, 2.0);
    for (var s = 0; s < 4; s++) {
      var blade = g.box(0.9, 6.4, 0.12, 0xf5ead2, 0, 3.2, 0);
      var arm = new THREE.Group(); arm.rotation.z = s * Math.PI / 2;
      arm.add(blade); sails.add(arm);
    }
    mill.add(sails); ctx.scene.add(mill); ctx.refs.millSails = sails;
    // Ember peak + salt pans + spires + stone circle + chapel
    var peak = g.cone(11, 17, 0x6b5a6e, 58, 6.5, -52, 8); ctx.scene.add(peak);
    ctx.scene.add(g.cone(4.2, 6, 0xf2ead8, 58, 13.5, -52, 8));
    ctx.scene.add(g.ball(1.1, 0xff7a3c, 58, 15.2, -52, 1.8));
    for (var p = 0; p < 5; p++) {
      var pan = g.cyl(3.4 - p * 0.3, 3.4 - p * 0.3, 0.25, 0xffffff,
        40 + (p % 3) * 6, 1.15, 12 + Math.floor(p / 3) * 7, 18);
      ctx.scene.add(pan);
    }
    [[8, -14, 9], [-52, -44, 11], [18, 52, 7]].forEach(function (sp) {
      ctx.scene.add(g.cone(2.6, sp[2], 0x7a6a80, sp[0], sp[2] / 2 - 0.5, sp[1], 7));
      ctx.scene.add(g.ball(0.55, 0xffc24d, sp[0], sp[2] - 0.2, sp[1], 1.6));
    });
    for (var st = 0; st < 8; st++) {
      var a = st / 8 * Math.PI * 2;
      var stone = g.box(0.9, 2.6 + (st % 3) * 0.5, 0.6, 0x8a7f72,
        -42 + Math.cos(a) * 5.5, d.heightAt(-42, 26) + 0.9, 26 + Math.sin(a) * 5.5);
      stone.rotation.y = -a; ctx.scene.add(stone);
    }
    var chapel = new THREE.Group(); chapel.position.set(-8, 0.4, -22);
    chapel.add(g.box(3.4, 3.2, 5, 0x9a8f80, 0, 1.2, 0));
    chapel.add(g.cone(2.6, 2.6, 0x5d6b66, 0, 4.1, 0, 4));
    chapel.add(g.ball(0.4, 0xffd97a, 0, 5.6, 0, 1.4));
    ctx.scene.add(chapel);
  },
  update: function (ctx, t) {
    if (ctx.refs.millSails) ctx.refs.millSails.rotation.z = t * 0.55;
  }
});
