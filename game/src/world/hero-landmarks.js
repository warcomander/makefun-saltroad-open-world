// Hero landmarks, delta skin: mangrove root-arch gate, turning
// waterwheel, kapok giant, lotus ponds, palm spires, banana grove,
// drowned stilt chapel. Silhouettes that pull forward.
SR.register('hero-landmarks', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers'), d = SR.get('world-data');
    // Mangrove root gate on Rootgate Holm: giant curved roots arching
    // over the causeway, canopy + hanging lanterns at the far end.
    var gate = new THREE.Group();
    gate.position.set(-37, d.heightAt(-37, -32) - 0.2, -32);
    gate.rotation.y = 0.9;
    gate.scale.setScalar(1.55);
    for (var i = 0; i < 9; i++) {
      var rib = new THREE.Mesh(new THREE.TorusGeometry(4.4 - Math.abs(i - 4) * 0.35, 0.42, 7, 16, Math.PI),
        SR.get('palette-materials').mat(i % 2 ? 0x4a5a34 : 0x5d4028));
      rib.position.set(-7.2 + i * 1.8, 0.1, 0); rib.rotation.y = Math.PI / 2;
      rib.castShadow = true; gate.add(rib);
      if (i % 2 === 0) gate.add(g.ball(0.34, 0xffb03a, -7.2 + i * 1.8, 3.4 - Math.abs(i - 4) * 0.3, 0.5, 1.4));
    }
    var vine = g.cyl(0.3, 0.3, 17, 0x3d5a2e, 0, 4.3, 0, 7);
    vine.rotation.z = Math.PI / 2; gate.add(vine);
    gate.add(g.cyl(0.9, 1.5, 6.5, 0x5d4028, 9.6, 3.0, 0, 9));
    var gcan = g.ball(3.6, 0x0a5c28, 9.6, 7.6, 0); gcan.scale.y = 0.55; gate.add(gcan);
    var gcan2 = g.ball(2.5, 0x128a34, 7.8, 6.6, 1.2); gcan2.scale.y = 0.55; gate.add(gcan2);
    ctx.scene.add(gate); ctx.refs.whale = gate;
    // Waterwheel on Mill Holm: rattan wheel turning in the sluice flow
    var mill = new THREE.Group();
    mill.position.set(2, d.heightAt(2, 30) - 0.3, 30);
    mill.add(g.cyl(0.32, 0.4, 9.5, 0x5d4028, -3.4, 4.4, 0, 8));
    mill.add(g.cyl(0.32, 0.4, 9.5, 0x5d4028, 3.4, 4.4, 0, 8));
    mill.add(g.box(7.6, 0.5, 0.6, 0x6b4a2f, 0, 8.9, 0));
    var hutRoof = g.cone(3.4, 1.7, 0xa87e34, 0, 10.2, 0, 4);
    hutRoof.rotation.y = Math.PI / 4; mill.add(hutRoof);
    var wheel = new THREE.Group(); wheel.position.set(0, 4.6, 1.4);
    var rim = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.34, 8, 24),
      SR.get('palette-materials').mat(0x8a5f36));
    rim.castShadow = true; wheel.add(rim);
    var rim2 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.22, 8, 20),
      SR.get('palette-materials').mat(0xa87e34));
    wheel.add(rim2);
    for (var sp = 0; sp < 8; sp++) {
      var spoke = g.box(0.34, 8.0, 0.34, 0x6b4a2f, 0, 0, 0);
      spoke.rotation.z = sp * Math.PI / 8; wheel.add(spoke);
      var pa = sp / 8 * Math.PI * 2;
      var paddle = g.box(1.5, 0.9, 0.22, 0xd9a84d, Math.cos(pa) * 4.1, Math.sin(pa) * 4.1, 0);
      paddle.rotation.z = pa; wheel.add(paddle);
    }
    wheel.add(g.ball(0.62, 0xffb03a, 0, 0, 0.4, 1.2));
    mill.add(wheel); ctx.scene.add(mill); ctx.refs.millSails = wheel;
    // Kapok giant + lotus ponds + palm spires + banana grove + chapel
    ctx.scene.add(g.cyl(2.2, 4.2, 15, 0x6b5a44, 58, 5.5, -52, 9));
    var kap = g.ball(9.5, 0x0a5c28, 58, 15.5, -52); kap.scale.y = 0.42; ctx.scene.add(kap);
    var kap2 = g.ball(6.5, 0x128a34, 52, 13.8, -48); kap2.scale.y = 0.45; ctx.scene.add(kap2);
    ctx.scene.add(g.ball(1.0, 0xff8ab0, 58, 12.6, -45, 1.2));
    for (var p = 0; p < 5; p++) {
      var pad = g.cyl(3.2 - p * 0.25, 3.2 - p * 0.25, 0.22, 0x128a34,
        40 + (p % 3) * 6, 0.62, 12 + Math.floor(p / 3) * 7, 14);
      ctx.scene.add(pad);
      ctx.scene.add(g.ball(0.55, 0xff8ab0, 40 + (p % 3) * 6 + 1.2, 1.05, 12 + Math.floor(p / 3) * 7, 0.7));
    }
    [[8, -14, 9], [-52, -44, 11], [18, 52, 7]].forEach(function (sp2) {
      var trunk = g.cyl(0.42, 0.66, sp2[2], 0x6b5a44, sp2[0], sp2[2] / 2 - 0.5, sp2[1], 8);
      trunk.rotation.z = 0.14; ctx.scene.add(trunk);
      var pc = g.ball(3.4, 0x0e6e30, sp2[0] + 1.2, sp2[2] + 0.6, sp2[1]);
      pc.scale.y = 0.38; ctx.scene.add(pc);
      ctx.scene.add(g.ball(0.55, 0xffc24d, sp2[0] + 1.2, sp2[2] - 0.7, sp2[1], 1.6));
    });
    for (var st = 0; st < 8; st++) {
      var a = st / 8 * Math.PI * 2;
      var bx = -42 + Math.cos(a) * 5.5, bz = 26 + Math.sin(a) * 5.5;
      var by = d.heightAt(bx, bz);
      ctx.scene.add(g.cyl(0.2, 0.3, 2.6, 0x7a9a3a, bx, by + 1.2, bz, 7));
      var leaf = g.cone(1.7, 2.6, 0x128a34, bx, by + 3.4, bz, 6);
      leaf.scale.z = 0.4; leaf.rotation.z = 0.5; ctx.scene.add(leaf);
    }
    var chapel = new THREE.Group(); chapel.position.set(-8, 0.4, -22);
    [[-1.4, -2], [1.4, -2], [-1.4, 2], [1.4, 2]].forEach(function (p2) {
      chapel.add(g.cyl(0.16, 0.18, 2.6, 0x5d4028, p2[0], 0.6, p2[1], 6));
    });
    chapel.add(g.box(3.4, 2.6, 5, 0xd9b98a, 0, 3.0, 0));
    var croof = g.cone(3.2, 2.2, 0xa87e34, 0, 5.4, 0, 4);
    croof.rotation.y = Math.PI / 4; chapel.add(croof);
    chapel.add(g.ball(0.45, 0xffd97a, 0, 6.8, 0, 1.4));
    ctx.scene.add(chapel);
  },
  update: function (ctx, t) {
    if (ctx.refs.millSails) ctx.refs.millSails.rotation.z = t * 0.55;
  }
});
