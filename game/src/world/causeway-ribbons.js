// Curved stone causeways between islands, built as arc segments so
// the road bends across the frame and reads in 3 seconds. Dry decks
// sit pale above water with plank ties; flooded decks sink dark
// under the surface with white foam edges. That contrast IS the
// inversion, readable in a still.
SR.register('causeway-ribbons', {
  arcPoint: function (c, i, t) {
    var d = SR.get('world-data'), a = d.island(c.a), b = d.island(c.b);
    var dx = b.x - a.x, dz = b.z - a.z, len = Math.sqrt(dx * dx + dz * dz);
    var bow = (i % 2 ? -1 : 1) * Math.min(4.2, len * 0.11);
    var px = -dz / len, pz = dx / len, s = Math.sin(Math.PI * t) * bow;
    return { x: SR.lerp(a.x, b.x, t) + px * s, z: SR.lerp(a.z, b.z, t) + pz * s,
             px: px, pz: pz, len: len };
  },
  build: function (ctx) {
    var d = SR.get('world-data'), g = SR.get('geometry-helpers');
    var self = this;
    ctx.refs.causeways = {};
    d.CROSSINGS.forEach(function (c, ci) {
      var flooded = c.id === 'cross-1';
      var grp = new THREE.Group(), foam = new THREE.Group();
      var decks = [], SEGS = 15;
      for (var s = 0; s < SEGS; s++) {
        var t0 = s / SEGS, t1 = (s + 1) / SEGS, tm = (t0 + t1) / 2;
        var p0 = self.arcPoint(c, ci, t0), p1 = self.arcPoint(c, ci, t1);
        var pm = self.arcPoint(c, ci, tm);
        var segLen = SR.dist2d(p0.x, p0.z, p1.x, p1.z) + 0.8;
        var yaw = -Math.atan2(p1.z - p0.z, p1.x - p0.x);
        var deckY = 0.92 + Math.sin(Math.PI * tm) * 0.5;
        var deck = g.box(segLen, 0.65, 4.8, flooded ? 0x3f5452 : 0xe3cf9f,
          pm.x, deckY, pm.z);
        deck.rotation.y = yaw; grp.add(deck); decks.push(deck);
        var tie = g.box(0.55, 0.14, 5.0, 0x8a6a44, pm.x, deckY + 0.38, pm.z);
        tie.rotation.y = yaw; grp.add(tie);
        [-1, 1].forEach(function (side) {
          var edge = g.box(segLen, 0.85, 0.5, 0x8a7f72,
            pm.x + pm.px * 2.35 * side, deckY + 0.1, pm.z + pm.pz * 2.35 * side);
          edge.rotation.y = yaw; grp.add(edge);
          var foamStrip = g.box(segLen, 0.1, 0.85, 0xeaf6f4,
            pm.x + pm.px * 2.7 * side, 0.5, pm.z + pm.pz * 2.7 * side);
          foamStrip.rotation.y = yaw; foam.add(foamStrip);
        });
      }
      grp.position.y = flooded ? -1.28 : 0;
      foam.visible = flooded;
      ctx.scene.add(grp); ctx.scene.add(foam);
      ctx.refs.causeways[c.id] = { group: grp, foam: foam, decks: decks };
    });
  },
  setFlooded: function (ctx, crossingId, flooded) {
    var road = ctx.refs.causeways[crossingId]; if (!road) return;
    road.group.position.y = flooded ? -1.28 : 0;
    road.foam.visible = flooded;
    road.decks.forEach(function (deck) {
      deck.material.color.setHex(flooded ? 0x3f5452 : 0xe3cf9f);
    });
    var ribbon = SR.get('lantern-route-ribbon');
    if (ribbon && ribbon.setFloodedPosts) ribbon.setFloodedPosts(ctx, crossingId, flooded);
  }
});
