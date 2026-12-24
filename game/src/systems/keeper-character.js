// The lantern-keeper, rebuilt for readability: face + white beard
// toward camera, LEFT arm raised holding a lit lantern, RIGHT hand
// gripping a tall staff, layered cloak (cape, tunic front, gold
// trim, belt buckle, scarf) instead of a plain red cone.
SR.register('keeper-character', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers');
    var pal = SR.get('palette-materials');
    var k = new THREE.Group();
    function limb(parent, x1, y1, z1, x2, y2, z2, r, color) {
      var a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
      var dir = b.clone().sub(a), len = dir.length();
      var m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.82, r, len, 9),
        pal.mat(color));
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      m.castShadow = true; parent.add(m); return m;
    }
    // legs + boots peeking under the hem
    k.add(g.cyl(0.26, 0.3, 1.05, 0x2c4a5a, -0.36, 0.72, 0.14, 8));
    k.add(g.cyl(0.26, 0.3, 1.05, 0x2c4a5a, 0.36, 0.72, -0.06, 8));
    var bootL = g.box(0.4, 0.34, 0.85, 0x3d2817, -0.36, 0.18, 0.34); k.add(bootL);
    var bootR = g.box(0.4, 0.34, 0.85, 0x3d2817, 0.36, 0.18, 0.14); k.add(bootR);
    // layered cloak: main body, dark hem, gold hem trim, side panels
    k.add(g.cyl(0.66, 1.08, 2.65, 0xb92c12, 0, 1.78, -0.1, 12));
    k.add(g.cyl(1.24, 1.38, 0.38, 0x7e1f0e, 0, 0.52, -0.1, 12));
    var hemTrim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.075, 8, 24),
      pal.mat(0xffc24d));
    hemTrim.position.set(0, 0.72, -0.1); hemTrim.rotation.x = Math.PI / 2; k.add(hemTrim);
    var panelL = g.box(0.52, 2.3, 0.2, 0x8c2410, -1.02, 1.55, -0.3);
    panelL.rotation.z = 0.2; k.add(panelL);
    var panelR = g.box(0.52, 2.3, 0.2, 0x8c2410, 1.02, 1.55, -0.3);
    panelR.rotation.z = -0.2; k.add(panelR);
    // teal tunic front with gold trim: the cloak reads as clothing
    var tunic = g.box(0.8, 2.25, 0.34, 0x17616e, 0, 1.98, 0.86);
    tunic.rotation.x = 0.05; k.add(tunic);
    k.add(g.box(0.12, 2.25, 0.1, 0xffc24d, -0.44, 1.98, 1.02));
    k.add(g.box(0.12, 2.25, 0.1, 0xffc24d, 0.44, 1.98, 1.02));
    k.add(g.box(0.13, 0.13, 0.1, 0xffc24d, 0, 2.62, 1.04));
    k.add(g.box(0.13, 0.13, 0.1, 0xffc24d, 0, 2.34, 1.04));
    // belt + big gold buckle + pouches
    k.add(g.cyl(1.04, 1.1, 0.38, 0x4a2f1a, 0, 2.04, -0.06, 12));
    k.add(g.box(0.46, 0.38, 0.16, 0xffc24d, 0, 2.04, 1.06));
    k.add(g.box(0.44, 0.52, 0.3, 0x7a5230, -0.92, 1.92, 0.34));
    k.add(g.box(0.44, 0.52, 0.3, 0x5d7a8c, 0.92, 1.92, 0.34));
    // shoulder cape + pads + clasp
    k.add(g.cyl(0.8, 1.22, 1.0, 0x8c2410, 0, 2.98, -0.16, 12));
    k.add(g.ball(0.4, 0xd93a22, -0.78, 3.14, 0.08));
    k.add(g.ball(0.4, 0xd93a22, 0.78, 3.14, 0.08));
    k.add(g.ball(0.17, 0xffc24d, 0, 3.08, 0.78, 0.6));
    // scarf: fat gold ring + front tail
    var scarf = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.23, 9, 18),
      pal.mat(0xffc24d));
    scarf.position.set(0, 3.36, 0.12); scarf.rotation.x = Math.PI / 2; k.add(scarf);
    var scarfTail = g.box(0.38, 1.3, 0.13, 0xffb03a, -0.66, 2.74, 0.78);
    scarfTail.rotation.z = 0.24; k.add(scarfTail);
    // head group on a neck pivot, so staging can turn the face
    // (eyes, brows, white beard) toward camera while the body keeps
    // striding along the route — never a faceless red lump from behind.
    var head = new THREE.Group(); head.position.set(0, 3.3, 0.1); k.add(head);
    head.add(g.ball(0.58, 0xe9a06b, 0, 0.5, 0.08));
    head.add(g.ball(0.16, 0xe9a06b, -0.56, 0.48, 0.08));
    head.add(g.ball(0.16, 0xe9a06b, 0.56, 0.48, 0.08));
    var nose = g.cone(0.15, 0.42, 0xdd8f52, 0, 0.42, 0.7, 8);
    nose.rotation.x = Math.PI / 2; head.add(nose);
    head.add(g.ball(0.12, 0x1d2733, -0.22, 0.6, 0.58));
    head.add(g.ball(0.12, 0x1d2733, 0.22, 0.6, 0.58));
    var browL = g.box(0.36, 0.11, 0.1, 0xf2ead8, -0.24, 0.78, 0.56);
    browL.rotation.z = 0.22; head.add(browL);
    var browR = g.box(0.36, 0.11, 0.1, 0xf2ead8, 0.24, 0.78, 0.56);
    browR.rotation.z = -0.22; head.add(browR);
    head.add(g.ball(0.3, 0xf2ead8, -0.34, 0.16, 0.38));
    head.add(g.ball(0.3, 0xf2ead8, 0.34, 0.16, 0.38));
    var beard = g.cone(0.5, 1.3, 0xf2ead8, 0, -0.18, 0.46, 9);
    beard.rotation.x = Math.PI; head.add(beard);
    head.add(g.box(0.56, 0.17, 0.18, 0xf2ead8, 0, 0.26, 0.62));
    var hood = g.cone(0.8, 1.45, 0x8c2410, 0, 1.12, -0.52, 12);
    hood.rotation.x = -0.42; head.add(hood);
    var hoodRim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.17, 9, 20),
      pal.mat(0xd93a22));
    hoodRim.position.set(0, 0.68, 0.2); hoodRim.rotation.x = 0.32; head.add(hoodRim);
    var hoodFlop = g.cone(0.3, 0.85, 0xb92c12, 0.34, 1.48, -0.82, 8);
    hoodFlop.rotation.z = -0.85; hoodFlop.rotation.x = -0.4; head.add(hoodFlop);
    head.add(g.ball(0.15, 0xffc24d, 0.66, 1.25, -0.96, 0.5));
    // LEFT arm raised high, holding the lit lantern up
    var armL = new THREE.Group(); armL.position.set(-0.78, 3.08, 0.1);
    limb(armL, 0, 0, 0, -0.85, 0.72, 0.05, 0.26, 0xd93a22);
    limb(armL, -0.85, 0.72, 0.05, -1.5, 2.05, 0.18, 0.21, 0xb92c12);
    armL.add(g.ball(0.27, 0xffc24d, -1.4, 1.78, 0.16));
    armL.add(g.ball(0.25, 0xe9a06b, -1.5, 2.08, 0.2));
    limb(armL, -1.5, 2.06, 0.2, -1.5, 1.84, 0.2, 0.045, 0x2c3440);
    var lamp = new THREE.Group(); lamp.position.set(-1.5, 1.34, 0.2);
    lamp.add(g.cone(0.52, 0.42, 0x2c3440, 0, 0.52, 0, 4));
    lamp.add(g.box(0.72, 0.14, 0.72, 0x2c3440, 0, -0.48, 0));
    [[-0.32, -0.32], [0.32, -0.32], [-0.32, 0.32], [0.32, 0.32]].forEach(function (c) {
      lamp.add(g.box(0.09, 0.95, 0.09, 0x2c3440, c[0], 0, c[1]));
    });
    var lampCore = g.ball(0.4, 0xff8a1e, 0, 0, 0, 1.15); lamp.add(lampCore);
    var halo = g.ball(0.62, 0xffc24d, 0, 0, 0, 0.8);
    halo.material.transparent = true; halo.material.opacity = 0.28; lamp.add(halo);
    var light = new THREE.PointLight(0xffc24d, 1.6, 18);
    lamp.add(light);
    armL.add(lamp); k.add(armL);
    // RIGHT arm down-forward, hand gripping the staff
    var armR = new THREE.Group(); armR.position.set(0.78, 3.08, 0.1);
    limb(armR, 0, 0, 0, 0.6, -0.72, 0.3, 0.26, 0xd93a22);
    limb(armR, 0.6, -0.72, 0.3, 0.76, -1.28, 0.74, 0.21, 0xb92c12);
    armR.add(g.ball(0.26, 0xffc24d, 0.72, -1.08, 0.62));
    armR.add(g.ball(0.25, 0xe9a06b, 0.78, -1.34, 0.8));
    k.add(armR);
    // tall staff planted beside him, pennant on top
    var staff = new THREE.Group(); staff.position.set(1.56, 0, 0.9);
    staff.add(g.cyl(0.085, 0.11, 5.1, 0x4a3524, 0, 2.55, 0, 8));
    staff.add(g.ball(0.19, 0xffc24d, 0, 5.22, 0, 0.8));
    var pennant = g.box(0.95, 0.42, 0.06, 0xd93a22, 0.52, 4.88, 0);
    staff.add(pennant);
    var spike = g.cone(0.16, 0.55, 0x8a7f72, 0, 0.12, 0, 8);
    spike.rotation.x = Math.PI; staff.add(spike);
    k.add(staff);
    // cargo pack with oil jars (behind, smaller than v1)
    k.add(g.box(0.85, 1.1, 0.5, 0x7a5230, 0, 2.5, -0.82));
    k.add(g.cyl(0.18, 0.22, 0.55, 0xffc24d, -0.26, 3.32, -0.82, 8));
    k.add(g.cyl(0.18, 0.22, 0.55, 0x7fd4c1, 0.26, 3.32, -0.82, 8));
    k.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    k.scale.setScalar(1.6);
    ctx.scene.add(k);
    ctx.refs.keeper = k; ctx.refs.keeperHead = head; ctx.refs.keeperParts =
      { armL: armL, armR: armR, bootL: bootL, bootR: bootR, scarfTail: scarfTail, lampCore: lampCore, pennant: pennant, head: head };
  }
});
