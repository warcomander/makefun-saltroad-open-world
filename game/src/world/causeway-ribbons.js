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
      // Banked flood: once a sluice drains this road, the held-back
      // flood stands deep blue along the far flank while the near
      // flank is exposed dry sand — the inversion split by the deck
      // itself, readable in a still, not only in the banner text.
      var bank = new THREE.Group();
      for (var bs = 0; bs < SEGS; bs++) {
        var bt = (bs + 0.5) / SEGS, bp = self.arcPoint(c, ci, bt);
        var b0 = self.arcPoint(c, ci, bs / SEGS);
        var b1 = self.arcPoint(c, ci, (bs + 1) / SEGS);
        var blen = SR.dist2d(b0.x, b0.z, b1.x, b1.z) + 0.9;
        var byaw = -Math.atan2(b1.z - b0.z, b1.x - b0.x);
        var floodSheet = g.box(blen, 0.18, 17, 0x032f52,
          bp.x - bp.px * 10.5, 0.72, bp.z - bp.pz * 10.5);
        floodSheet.rotation.y = byaw; bank.add(floodSheet);
        var foamLine = g.box(blen, 0.12, 0.8, 0xeaf6f4,
          bp.x - bp.px * 2.75, 0.72, bp.z - bp.pz * 2.75);
        foamLine.rotation.y = byaw; bank.add(foamLine);
        var dryFlat = g.box(blen, 0.14, 8.5, 0xe8cf96,
          bp.x + bp.px * 6.4, 0.56, bp.z + bp.pz * 6.4);
        dryFlat.rotation.y = byaw; bank.add(dryFlat);
      }
      bank.visible = false;
      ctx.scene.add(bank);
      ctx.refs.causeways[c.id] = { group: grp, foam: foam, decks: decks,
        bank: bank };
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
  },
  setBanked: function (ctx, crossingId, banked) {
    var road = ctx.refs.causeways[crossingId]; if (!road) return;
    if (road.bank) road.bank.visible = !!banked;
  }
});
