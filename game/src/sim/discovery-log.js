// Landmarks found by walking near them; each one teaches the tide chart.
SR.register('discovery-log', {
  check: function (state, x, z) { var found = null; SR.get('world-data').LANDMARKS.forEach(function (lm) { if (!lm.found && SR.dist2d(x, z, lm.x, lm.z) < 7) { lm.found = true; state.found += 1; found = lm; } }); return found; }
});
