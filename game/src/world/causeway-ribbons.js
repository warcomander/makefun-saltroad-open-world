// Curved BAMBOO causeways between delta islands: golden plank decks
// on visible stilts, green bamboo rails, dark plank ties every
// segment. Flooded decks sink dark under emerald water with white
// foam edges. That contrast IS the inversion, readable in a still.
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
        var deck = g.box(segLen, 0.55, 4.8, flooded ? 0x2e4a3a : 0xd9a84d,
          pm.x, deckY, pm.z);
        deck.rotation.y = yaw; grp.add(deck); decks.push(deck);
        [0.22, 0.72].forEach(function (ft) {
          var tx = SR.lerp(p0.x, p1.x, ft), tz = SR.lerp(p0.z, p1.z, ft);
          var tie = g.box(0.5, 0.16, 5.0, 0x6b4a2f, tx, deckY + 0.34, tz);
          tie.rotation.y = yaw; grp.add(tie);
        });
        [-1, 1].forEach(function (side) {
          var rail = g.box(segLen, 0.34, 0.34, 0x7a9a3a,
            pm.x + pm.px * 2.35 * side, deckY + 1.05, pm.z + pm.pz * 2.35 * side);
          rail.rotation.y = yaw; grp.add(rail);
          if (s % 2 === 0) {
            grp.add(g.cyl(0.17, 0.2, deckY + 2.6, 0x5d7a2e,
              pm.x + pm.px * 2.35 * side, deckY - 0.6, pm.z + pm.pz * 2.35 * side, 7));
            grp.add(g.cyl(0.15, 0.18, deckY + 2.2, 0x6b4a2f,
              pm.x + pm.px * 1.9 * side, deckY - 0.9, pm.z + pm.pz * 1.9 * side, 7));
          }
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
      deck.material.color.setHex(flooded ? 0x2e4a3a : 0xd9a84d);
    });
    var ribbon = SR.get('lantern-route-ribbon');
    if (ribbon && ribbon.setFloodedPosts) ribbon.setFloodedPosts(ctx, crossingId, flooded);
  }
});
