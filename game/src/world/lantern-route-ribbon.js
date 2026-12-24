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
        post.add(g.cyl(0.1, 0.14, 2.7, 0x4a3524, 0, 1.35, 0, 7));
        post.add(g.box(0.62, 0.12, 0.62, 0x2c3440, 0, 3.18, 0));
        var lamp = g.ball(0.48, 0xff8a1e, 0, 2.78, 0, 0.9);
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
        SR.clamp(d.heightAt(p[0], p[1]) + 2.2, 2.7, 4.8), p[1]);
    }));
    var tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 72, 0.46, 7),
      SR.get('palette-materials').mat(0x2ee6c8, { emissive: 0x12b89a, glow: 1.15 }));
    grp.add(tube);
    for (var i = 0; i <= 16; i++) {
      var p = curve.getPoint(i / 16);
      grp.add(g.ball(0.72, 0x2ee6c8, p.x, p.y + 0.3, p.z, 1.0));
    }
  }
});
