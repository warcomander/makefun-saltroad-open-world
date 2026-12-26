// The longboat: long narrow teak hull, upturned bow/stern, thatch
// canopy on bamboo posts, clay cargo jars, big stern lantern, foam
// wake. The vehicle half of the crossing — no sail remains.
SR.register('sail-skiff', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers');
    var s = new THREE.Group();
    var hull = g.box(2.1, 1.0, 8.6, 0x7a4a2a, 0, 0.55, 0); s.add(hull);
    var bow = g.cone(1.05, 3.0, 0x8a5a34, 0, 1.0, 5.2, 4);
    bow.rotation.x = Math.PI / 2.6; bow.rotation.y = Math.PI / 4; s.add(bow);
    var stern = g.cone(1.0, 2.6, 0x8a5a34, 0, 1.05, -5.1, 4);
    stern.rotation.x = -Math.PI / 2.6; stern.rotation.y = Math.PI / 4; s.add(stern);
    s.add(g.box(2.3, 0.26, 8.8, 0x5d3a20, 0, 1.12, 0));
    s.add(g.box(1.8, 0.2, 7.8, 0xd9b98a, 0, 1.3, 0));
    s.add(g.box(0.24, 0.5, 8.6, 0xf07d1e, -1.08, 0.95, 0));
    s.add(g.box(0.24, 0.5, 8.6, 0xf07d1e, 1.08, 0.95, 0));
    // thatch canopy: three arc slabs on bamboo posts
    [[-0.85, 2.55, 0.55], [0, 3.05, 0], [0.85, 2.55, -0.55]].forEach(function (sl) {
      var slab = g.box(1.15, 0.16, 4.6, 0xa87e34, sl[0], sl[1], -0.4);
      slab.rotation.z = sl[2]; s.add(slab);
    });
    [[-0.95, 1.7], [0.95, 1.7], [-0.95, -2.5], [0.95, -2.5]].forEach(function (p) {
      s.add(g.cyl(0.09, 0.11, 1.9, 0x7a9a3a, p[0], 2.0, p[1], 7));
    });
    ctx.refs.sail = s;
    // clay jars + crates under the canopy, lantern at the stern
    s.add(g.cyl(0.42, 0.52, 1.0, 0xb35a32, -0.5, 1.9, 2.9, 9));
    s.add(g.cyl(0.36, 0.46, 0.85, 0x067a5e, 0.55, 1.82, 3.1, 9));
    s.add(g.cyl(0.34, 0.42, 0.9, 0xffc24d, 0.5, 1.85, -3.4, 9));
    s.add(g.box(0.85, 0.85, 0.85, 0xd9a84d, -0.45, 1.82, -3.5));
    s.add(g.cyl(0.08, 0.1, 2.6, 0x7a9a3a, 0, 2.4, -4.5, 7));
    s.add(g.ball(0.46, 0xffb03a, 0, 3.9, -4.5, 2.0));
    s.add(g.cone(0.66, 0.5, 0xa87e34, 0, 4.45, -4.5, 8));
    var flag = g.box(1.0, 0.44, 0.06, 0xf07d1e, 0.55, 3.35, 4.6); s.add(flag);
    s.add(g.cyl(0.07, 0.09, 2.2, 0x7a9a3a, 0, 2.4, 4.6, 7));
    ctx.refs.skiffFlag = flag;
    // bow spray: white burst where the hull cuts the flood
    [[-1.5, 0.7, 5.6, 0.75], [1.5, 0.7, 5.6, 0.75], [-2.1, 0.45, 4.4, 0.6],
     [2.1, 0.45, 4.4, 0.6], [-1.1, 1.15, 6.3, 0.5], [1.1, 1.15, 6.3, 0.5],
     [0, 0.5, 6.9, 0.85]].forEach(function (sp) {
      var ball = g.ball(sp[3], 0xf4fbfa, sp[0], sp[1], sp[2], 0.3);
      ball.scale.y = 0.62; s.add(ball);
    });
    // V wake arms spreading behind the stern
    [-1, 1].forEach(function (side) {
      var arm = g.box(0.85, 0.14, 15, 0xf4fbfa, side * 3.4, 0.08, -11.5);
      arm.rotation.y = side * 0.34;
      arm.material = SR.get('palette-materials').mat(0xf4fbfa, { alpha: 0.55 });
      s.add(arm);
    });
    for (var w = 0; w < 5; w++) {
      var foam = g.box(1.7 + w * 0.9, 0.16, 2.4, 0xf4fbfa, 0, 0.1, -6.2 - w * 2.1);
      foam.material = SR.get('palette-materials').mat(0xf4fbfa, { alpha: 0.85 - w * 0.13 });
      s.add(foam);
    }
    s.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    ctx.scene.add(s); ctx.refs.skiff = s;
  },
  update: function (ctx, t) {
    var s = ctx.refs.skiff; if (!s) return;
    s.position.y = 0.32 + Math.sin(t * 1.25) * 0.13;
    s.rotation.z = (ctx.state.boatHeel || 0) + Math.sin(t * 0.9) * 0.045;
    s.rotation.x = (ctx.state.boatPitch || 0) + Math.sin(t * 1.1 + 1) * 0.03;
    if (ctx.refs.skiffFlag) ctx.refs.skiffFlag.rotation.y = Math.sin(t * 4.2) * 0.4;
  }
});
