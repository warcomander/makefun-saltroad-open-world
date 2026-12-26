// Docks at every village and home: where foot travel becomes sailing.
SR.register('dock-and-piers', {
  build: function (ctx) {
    var d = SR.get('world-data'), g = SR.get('geometry-helpers');
    ctx.refs.docks = {};
    d.ISLANDS.slice(0, 8).forEach(function (isl, i) {
      var ang = i * 0.9 + 0.6;
      var x = isl.x + Math.cos(ang) * isl.r * 0.92;
      var z = isl.z + Math.sin(ang) * isl.r * 0.92;
      var grp = new THREE.Group(); grp.position.set(x, 0.55, z);
      grp.rotation.y = -ang;
      grp.add(g.box(7, 0.35, 2.2, 0xd9a84d, 2.5, 0, 0));
      for (var p = 0; p < 4; p++) {
        grp.add(g.cyl(0.16, 0.16, 1.6, 0x5d4028, p * 1.9, -0.7, 0.95, 6));
        grp.add(g.cyl(0.16, 0.16, 1.6, 0x5d4028, p * 1.9, -0.7, -0.95, 6));
      }
      grp.add(g.cyl(0.45, 0.55, 1.0, 0xb35a32, 0.6, 0.65, 0.5, 9));
      grp.add(g.cyl(0.42, 0.42, 1.0, 0x7a5230, 1.7, 0.7, -0.5, 9));
      grp.add(g.ball(0.3, 0xffc24d, 5.6, 1.7, 0, 1.5));
      grp.add(g.cyl(0.07, 0.09, 1.7, 0x4a3524, 5.6, 0.85, 0, 6));
      ctx.scene.add(grp);
      ctx.refs.docks[isl.id] = { x: x + Math.cos(ang) * 6, z: z + Math.sin(ang) * 6 };
    });
  }
});
