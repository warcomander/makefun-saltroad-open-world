// 12 crossings x 6 tides x 4 winds = 288 generated routes, each priced.
SR.register('route-matrix-288', {
  build: function () { var d = SR.get('world-data'), tc = SR.get('tide-clock'), routes = [];
    d.CROSSINGS.forEach(function (c) { for (var t = 0; t < 6; t++) for (var w = 0; w < 4; w++) {
      var dry = tc.walkable(c, t);
      routes.push({ crossing: c.id, tide: t, wind: w, dry: dry,
        minutes: Math.round((dry ? 14 : 26) + c.depth * 9 + w * 2),
        risk: Math.round(SR.clamp((dry ? 12 : 48) + c.depth * 22 - w * 4, 2, 96)),
        salvage: Math.round(18 + c.depth * 30 + (dry ? 0 : 22)) }); } });
    return routes; },
  best: function (routes) { return routes.slice().sort(function (a, b) { return a.minutes + a.risk - b.minutes - b.risk; })[0]; }
});
