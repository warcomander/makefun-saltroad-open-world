// Deterministic seeded random so shots and routes repeat byte for byte.
SR.register('rng-seeded', {
  make: function (seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }, pick: function (rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
});
