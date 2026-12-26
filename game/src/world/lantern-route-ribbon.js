// The lantern route: glowing posts along every curved causeway
// (tilted and dim on flooded roads) + a fat ribbon line from keeper
// to the task village, so the route reads across the whole frame.
SR.register('lantern-route-ribbon', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers'), d = SR.get('world-data');
    var causeways = SR.get('causeway-ribbons');
    ctx.refs.routeGroup = new THREE.Group(); ctx.scene.add(ctx.refs.routeGroup);
    ctx.refs.routePosts = {};
    d.CROSSINGS.forEach(function (c, ci) {
      ctx.refs.routePosts[c.id] = [];
      for (var i = 1; i <= 5; i++) {
        var t = i / 6, p = causeways.arcPoint(c, ci, t);
        var x = p.x + p.px * 2.9, z = p.z + p.pz * 2.9;
        var post = new THREE.Group();
        post.position.set(x, 0.55, z);
        post.add(g.cyl(0.13, 0.17, 3.0, 0x7a9a3a, 0, 1.5, 0, 7));
        var cap = g.cone(0.72, 0.5, 0xc9a24d, 0, 3.45, 0, 8); post.add(cap);
        var lamp = g.ball(0.58, 0xff8a1e, 0, 2.9, 0, 1.0);
        post.add(lamp);
        ctx.scene.add(post);
        ctx.refs.routePosts[c.id].push({ group: post, lamp: lamp });
      }
    });
    this.setFloodedPosts(ctx, 'cross-1', true);
  },
  setFloodedPosts: function (ctx, crossingId, flooded) {
    var posts = (ctx.refs.routePosts || {})[crossingId]; if (!posts) return;
    posts.forEach(function (p, i) {
      p.group.rotation.z = flooded ? 0.38 + (i % 3) * 0.14 : 0;
      p.group.rotation.x = flooded ? 0.16 : 0;
      p.group.position.y = flooded ? -0.25 : 0.55;
      p.lamp.material.color.setHex(flooded ? 0xb34a32 : 0xffa62e);
      p.lamp.material.emissive.setHex(flooded ? 0x7e1f0e : 0xffa62e);
    });
  },
  drawRoute: function (ctx, points) {
    var grp = ctx.refs.routeGroup;
    while (grp.children.length) grp.remove(grp.children[0]);
    var g = SR.get('geometry-helpers');
    var d = SR.get('world-data');
    var curve = new THREE.CatmullRomCurve3(points.map(function (p) {
      return new THREE.Vector3(p[0],
        SR.clamp(d.heightAt(p[0], p[1]) + 2.2, 2.6, 4.6), p[1]);
    }));
    var tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 72, 0.55, 7),
      SR.get('palette-materials').mat(0xff8a1e, { emissive: 0xff7a00, glow: 1.35 }));
    grp.add(tube);
    // Big chevrons marching along the route: direction reads at 128px.
    for (var i = 1; i <= 9; i++) {
      var p = curve.getPoint(i / 10), tan = curve.getTangent(i / 10);
      var chev = g.cone(1.25, 3.0, 0xff7a1e, p.x, p.y + 1.35, p.z, 4);
      chev.material = SR.get('palette-materials').mat(0xff7a1e,
        { emissive: 0xff6a00, glow: 1.1 });
      chev.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(tan.x, 0.12, tan.z).normalize());
      chev.scale.set(1, 1, 0.42);
      grp.add(chev);
    }
    // Destination beam + ground ring: the goal pulls across the frame.
    var end = curve.getPoint(1);
    var beam = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 4.6, 42, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffb03a, transparent: true,
        opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.set(end.x, 21, end.z); grp.add(beam);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.65, 8, 28),
      SR.get('palette-materials').mat(0xffc21e, { emissive: 0xff9d00, glow: 1.2 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(end.x, end.y + 0.4, end.z);
    grp.add(ring);
  }
});
