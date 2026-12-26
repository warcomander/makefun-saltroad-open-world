// The lantern-keeper, delta skin: saturated YELLOW rain poncho +
// wide conical straw hat (silhouette reads at 128px), face 3/4 to
// camera, LEFT arm raised OUTWARD holding a big lit lantern clear
// of the face, RIGHT hand gripping a bamboo staff.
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
    k.add(g.cyl(0.62, 1.38, 2.65, 0xffc21e, 0, 1.78, -0.1, 12));
    k.add(g.cyl(1.42, 1.56, 0.38, 0xf07d1e, 0, 0.52, -0.1, 12));
    var hemTrim = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.09, 8, 24),
      pal.mat(0x067a5e));
    hemTrim.position.set(0, 0.72, -0.1); hemTrim.rotation.x = Math.PI / 2; k.add(hemTrim);
    var panelL = g.box(0.52, 2.3, 0.2, 0xf59a1e, -1.12, 1.55, -0.3);
    panelL.rotation.z = 0.2; k.add(panelL);
    var panelR = g.box(0.52, 2.3, 0.2, 0xf59a1e, 1.12, 1.55, -0.3);
    panelR.rotation.z = -0.2; k.add(panelR);
    // teal tunic front with gold trim: the cloak reads as clothing
    var tunic = g.box(0.8, 2.25, 0.34, 0x067a5e, 0, 1.98, 0.92);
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
    k.add(g.cyl(0.8, 1.3, 1.0, 0xf07d1e, 0, 2.98, -0.16, 12));
    k.add(g.ball(0.42, 0xffc21e, -0.82, 3.14, 0.08));
    k.add(g.ball(0.42, 0xffc21e, 0.82, 3.14, 0.08));
    k.add(g.ball(0.17, 0xffc24d, 0, 3.08, 0.78, 0.6));
    // scarf: fat gold ring + front tail
    var scarf = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.23, 9, 18),
      pal.mat(0x067a5e));
    scarf.position.set(0, 3.36, 0.12); scarf.rotation.x = Math.PI / 2; k.add(scarf);
    var scarfTail = g.box(0.38, 1.3, 0.13, 0x0d9e7a, -0.66, 2.74, 0.84);
    scarfTail.rotation.z = 0.24; k.add(scarfTail);
    // head: warm skin, nose, eyes, white brows + beard, hood behind
    k.add(g.ball(0.58, 0xe9a06b, 0, 3.8, 0.18));
    k.add(g.ball(0.16, 0xe9a06b, -0.56, 3.78, 0.18));
    k.add(g.ball(0.16, 0xe9a06b, 0.56, 3.78, 0.18));
    var nose = g.cone(0.15, 0.42, 0xdd8f52, 0, 3.72, 0.8, 8);
    nose.rotation.x = Math.PI / 2; k.add(nose);
    k.add(g.ball(0.105, 0x1d2733, -0.22, 3.9, 0.68));
    k.add(g.ball(0.105, 0x1d2733, 0.22, 3.9, 0.68));
    var browL = g.box(0.34, 0.1, 0.1, 0xf2ead8, -0.24, 4.08, 0.66);
    browL.rotation.z = 0.22; k.add(browL);
    var browR = g.box(0.34, 0.1, 0.1, 0xf2ead8, 0.24, 4.08, 0.66);
    browR.rotation.z = -0.22; k.add(browR);
    k.add(g.ball(0.27, 0xf2ead8, -0.32, 3.46, 0.48));
    k.add(g.ball(0.27, 0xf2ead8, 0.32, 3.46, 0.48));
    var beard = g.cone(0.36, 0.9, 0xf2ead8, 0, 3.26, 0.54, 9);
    beard.rotation.x = Math.PI; k.add(beard);
    k.add(g.box(0.52, 0.16, 0.18, 0xf2ead8, 0, 3.56, 0.72));
    var hat = g.cone(1.14, 0.58, 0xe8c97a, 0, 4.56, 0.0, 14);
    hat.rotation.x = -0.12; k.add(hat);
    var hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.11, 8, 20),
      pal.mat(0xf07d1e));
    hatBand.position.set(0, 4.38, 0.04); hatBand.rotation.x = Math.PI / 2 + 0.1; k.add(hatBand);
    k.add(g.ball(0.16, 0xff8a1e, 0, 4.94, -0.05, 0.7));
    // LEFT arm raised high, holding the lit lantern up
    var armL = new THREE.Group(); armL.position.set(-0.78, 3.08, 0.1);
    limb(armL, 0, 0, 0, -1.0, 0.55, 0.3, 0.27, 0xffc21e);
    limb(armL, -1.0, 0.55, 0.3, -1.72, 1.35, 0.55, 0.22, 0xf59a1e);
    armL.add(g.ball(0.28, 0x067a5e, -1.6, 1.12, 0.5));
    armL.add(g.ball(0.26, 0xe9a06b, -1.74, 1.38, 0.56));
    limb(armL, -1.74, 1.36, 0.56, -1.74, 1.12, 0.56, 0.05, 0x2c3440);
    var lamp = new THREE.Group(); lamp.position.set(-1.74, 0.55, 0.56); lamp.scale.setScalar(1.3);
    lamp.add(g.cone(0.62, 0.45, 0xa87e34, 0, 0.54, 0, 8));
    lamp.add(g.box(0.72, 0.14, 0.72, 0x2c3440, 0, -0.48, 0));
    [[-0.32, -0.32], [0.32, -0.32], [-0.32, 0.32], [0.32, 0.32]].forEach(function (c) {
      lamp.add(g.box(0.09, 0.95, 0.09, 0x2c3440, c[0], 0, c[1]));
    });
    var lampCore = g.ball(0.46, 0xff8a1e, 0, 0, 0, 1.25); lamp.add(lampCore);
    var halo = g.ball(0.62, 0xffc24d, 0, 0, 0, 0.8);
    halo.material.transparent = true; halo.material.opacity = 0.28; lamp.add(halo);
    var light = new THREE.PointLight(0xffc24d, 1.6, 18);
    lamp.add(light);
    armL.add(lamp); k.add(armL);
    // RIGHT arm down-forward, hand gripping the staff
    var armR = new THREE.Group(); armR.position.set(0.78, 3.08, 0.1);
    limb(armR, 0, 0, 0, 0.6, -0.72, 0.3, 0.27, 0xffc21e);
    limb(armR, 0.6, -0.72, 0.3, 0.76, -1.28, 0.74, 0.22, 0xf59a1e);
    armR.add(g.ball(0.26, 0xffc24d, 0.72, -1.08, 0.62));
    armR.add(g.ball(0.25, 0xe9a06b, 0.78, -1.34, 0.8));
    k.add(armR);
    // tall staff planted beside him, pennant on top
    var staff = new THREE.Group(); staff.position.set(1.56, 0, 0.9);
    staff.add(g.cyl(0.09, 0.11, 5.1, 0x7a9a3a, 0, 2.55, 0, 8));
    staff.add(g.ball(0.19, 0xffc24d, 0, 5.22, 0, 0.8));
    var pennant = g.box(0.95, 0.42, 0.06, 0x067a5e, 0.52, 4.88, 0);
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
    ctx.refs.keeper = k; ctx.refs.keeperParts =
      { armL: armL, armR: armR, bootL: bootL, bootR: bootR, scarfTail: scarfTail, lampCore: lampCore, pennant: pennant };
  }
});
