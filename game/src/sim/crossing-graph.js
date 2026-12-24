// Island graph over the 12 crossings; shortest dry path home.
SR.register('crossing-graph', {
  neighbours: function (id) { var out = []; SR.get('world-data').CROSSINGS.forEach(function (c) {
      if (c.a === id) out.push(c.b); if (c.b === id) out.push(c.a); }); return out; },
  pathHome: function (from) { var seen = { home: null }, q = ['home'];
    while (q.length) { var cur = q.shift(); if (cur === from) break;
      this.neighbours(cur).forEach(function (n) { if (!(n in seen)) { seen[n] = cur; q.push(n); } }); }
    var path = [], at = from; while (at) { path.unshift(at); at = seen[at]; } return path; }
});
