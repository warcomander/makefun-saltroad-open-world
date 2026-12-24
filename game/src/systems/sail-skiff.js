// The sail-skiff: hull, mast, big cream sail with vermilion stripe,
// lantern stern, cargo crates. The vehicle half of the crossing.
SR.register('sail-skiff', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers');
    var s = new THREE.Group();
    var hull = g.box(2.3, 1.0, 6.4, 0x7a4a2a, 0, 0.55, 0); s.add(hull);
    var bow = g.cone(1.16, 2.4, 0x8a5a34, 0, 0.62, 4.25, 4);
    bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; s.add(bow);
    s.add(g.box(2.5, 0.28, 6.6, 0x5d3a20, 0, 1.12, 0));
    s.add(g.box(2.0, 0.22, 5.6, 0xd9b98a, 0, 1.3, 0));
    s.add(g.cyl(0.11, 0.14, 7.6, 0x4a3524, 0, 4.9, 0.7, 8));
    // triangular sail, custom geometry, double-sided
    var sailGeo = new THREE.BufferGeometry();
    sailGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 8.35, 0.7,  0, 2.0, 0.7,  0, 2.15, -3.6,
      0, 8.35, 0.7,  0, 2.15, -3.6,  0, 6.4, -1.5], 3));
    sailGeo.computeVertexNormals();
    var sail = new THREE.Mesh(sailGeo, SR.get('palette-materials')
      .mat(0xf7cf8f, { double: true }));
    sail.castShadow = true;
    // sail + stripe + jib pivot on the mast so the rig trims to
    // the wind while sailing (spread reads from astern), and lies
    // fore-and-aft at rest on foot
    var rig = new THREE.Group(); rig.position.set(0, 0, 0.7);
    sail.position.z = -0.7; rig.add(sail); ctx.refs.sail = sail;
    ctx.refs.sailRig = rig; s.add(rig);
    var stripeGeo = new THREE.BufferGeometry();
    stripeGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      0.03, 6.9, 0.55,  0.03, 5.5, 0.55,  0.03, 5.55, -2.2], 3));
    stripeGeo.computeVertexNormals();
    var stripe = new THREE.Mesh(stripeGeo, SR.get('palette-materials')
      .mat(0xd93a22, { double: true }));
    stripe.position.z = -0.7; rig.add(stripe);
    var jibGeo = new THREE.BufferGeometry();
    jibGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 7.6, 0.7,  0, 2.0, 0.9,  0, 2.1, 4.6], 3));
    jibGeo.computeVertexNormals();
    var jib = new THREE.Mesh(jibGeo, SR.get('palette-materials')
      .mat(0xffd9a8, { double: true }));
    jib.position.z = -0.7; rig.add(jib);
    s.add(g.box(0.95, 0.95, 0.95, 0xb34a32, -0.5, 1.85, -2.2));
    s.add(g.box(0.8, 0.8, 0.8, 0x7fd4c1, 0.55, 1.75, -2.5));
    s.add(g.cyl(0.34, 0.38, 0.95, 0xffc24d, 0.6, 1.85, -1.2, 9));
    s.add(g.cyl(0.07, 0.09, 2.2, 0x4a3524, 0, 2.3, -3.3, 7));
    s.add(g.ball(0.34, 0xffd97a, 0, 3.55, -3.3, 2.0));
    var flag = g.box(1.15, 0.5, 0.06, 0xd93a22, 0.6, 8.55, 0.7); s.add(flag);
    ctx.refs.skiffFlag = flag;
    s.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    ctx.scene.add(s); ctx.refs.skiff = s;
  },
  update: function (ctx, t) {
    var s = ctx.refs.skiff; if (!s) return;
    s.position.y = 0.32 + Math.sin(t * 1.25) * 0.13;
    s.rotation.z = Math.sin(t * 0.9) * 0.045;
    s.rotation.x = Math.sin(t * 1.1 + 1) * 0.03;
    if (ctx.refs.skiffFlag) ctx.refs.skiffFlag.rotation.y = Math.sin(t * 4.2) * 0.4;
    if (ctx.refs.sailRig) ctx.refs.sailRig.rotation.y =
      ctx.state.mode === 'sail' ? 0.2 + Math.sin(t * 1.7) * 0.05 : 0;
  }
});
