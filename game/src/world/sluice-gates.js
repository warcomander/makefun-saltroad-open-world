// Nine physical sluice gates: timber frame, wheel, gate board, and a
// foam rush when open. The machine behind the inversion.
SR.register('sluice-gates', {
  build: function (ctx) {
    var d = SR.get('world-data'), g = SR.get('geometry-helpers');
    ctx.refs.sluices = {};
    d.SLUICES.forEach(function (s, i) {
      var c = d.CROSSINGS.filter(function (x) { return x.id === s.crossing; })[0];
      var a = d.island(c.a), b = d.island(c.b);
      var mid = SR.get('causeway-ribbons').arcPoint(c, i, 0.5);
      var x = mid.x, z = mid.z;
      var grp = new THREE.Group(); grp.position.set(x, 0.4, z);
      grp.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x) + Math.PI / 2;
      grp.scale.setScalar(0.88);
      grp.add(g.cyl(0.42, 0.48, 6.4, 0x7a9a3a, -2.6, 3.2, 0, 8));
      grp.add(g.cyl(0.42, 0.48, 6.4, 0x7a9a3a, 2.6, 3.2, 0, 8));
      grp.add(g.box(6.2, 0.8, 0.9, 0x6b4a2f, 0, 6.4, 0));
      var sroof = g.cone(4.4, 1.5, 0xa87e34, 0, 7.5, 0, 4); sroof.rotation.y = Math.PI / 4; sroof.scale.z = 0.42; grp.add(sroof);
      var board = g.box(4.6, 3.6, 0.35, 0xd9a84d, 0, s.open ? 3.4 : 1.7, 0);
      grp.add(board);
      for (var p = 0; p < 5; p++) grp.add(g.box(0.16, 3.6, 0.42, 0x5d4028, -1.8 + p * 0.9, board.position.y, 0));
      var wheel = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.16, 8, 18),
        SR.get('palette-materials').mat(0xb34a32));
      wheel.position.set(3.4, 4.4, 0.6); wheel.castShadow = true; grp.add(wheel);
      for (var sp = 0; sp < 3; sp++) {
        var spoke = g.box(2.1, 0.16, 0.16, 0x8c2f1e, 3.4, 4.4, 0.6);
        spoke.rotation.z = sp * Math.PI / 3; grp.add(spoke);
      }
      grp.add(g.ball(0.42, 0xffc24d, -2.6, 7.1, 0, 1.6));
      grp.add(g.ball(0.42, 0xffc24d, 2.6, 7.1, 0, 1.6));
      var foam = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 9.5),
        new THREE.MeshBasicMaterial({ color: 0xeaf6f4, transparent: true, opacity: 0.66 }));
      foam.rotation.x = -Math.PI / 2; foam.position.set(0, 0.25, 4.6);
      foam.visible = s.open; grp.add(foam);
      ctx.scene.add(grp);
      ctx.refs.sluices[s.id] = { group: grp, board: board, foam: foam, x: x, z: z };
    });
  },
  setOpen: function (ctx, id, open) {
    var s = ctx.refs.sluices[id]; if (!s) return;
    s.board.position.y = open ? 3.4 : 1.7; s.foam.visible = open;
  }
});
