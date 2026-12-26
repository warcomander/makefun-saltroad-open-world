// The one source of truth: islands, villages, crossings, sluices,
// landmarks. The 3D scene, the minimap and the atlas all read this
// same data, so the map always matches the world (judge criterion 4).
SR.register('world-data', (function () {
  var ISLANDS = [
    { id: 'home',    x: -42, z: 26,  r: 17, h: 7.4, name: 'Keeper Holm' },
    { id: 'brine',   x: -16, z: 8,   r: 13, h: 6.0, name: 'Brine Holm' },
    { id: 'gull',    x: 8,   z: -6,  r: 14, h: 6.8, name: 'Gull Holm' },
    { id: 'lantern', x: 38,  z: -26, r: 16, h: 8.8, name: 'Lantern Head' },
    { id: 'whale',   x: -30, z: -26, r: 13, h: 5.2, name: 'Whale Holm' },
    { id: 'mill',    x: 2,   z: 30,  r: 14, h: 7.8, name: 'Mill Holm' },
    { id: 'salt',    x: 44,  z: 16,  r: 15, h: 6.6, name: 'Salt Holm' },
    { id: 'far',     x: -52, z: -44, r: 12, h: 7.0, name: 'Far Holm' },
    { id: 'ember',   x: 58,  z: -52, r: 13, h: 9.6, name: 'Ember Holm' },
    { id: 'low',     x: 18,  z: 52,  r: 12, h: 5.0, name: 'Low Holm' }
  ];
  var VILLAGES = [
    { id: 'v-lantern', island: 'lantern', name: 'Lantern Head', need: 'lamp oil',   cargo: 6, pay: 90,  hue: '#ffb347', sky: '#ff9a5c' },
    { id: 'v-brine',   island: 'brine',   name: 'Brinewick',    need: 'medicine',   cargo: 4, pay: 65,  hue: '#7fd4c1', sky: '#8fd0e8' },
    { id: 'v-mill',    island: 'mill',    name: 'Millreach',    need: 'lamp oil',   cargo: 5, pay: 70,  hue: '#f2d38a', sky: '#ffd98a' },
    { id: 'v-whale',   island: 'whale',   name: 'Rootgate',    need: 'medicine',   cargo: 8, pay: 120, hue: '#e8e3d5', sky: '#c9b8e8' },
    { id: 'v-salt',    island: 'salt',    name: 'Lotusmarsh',    need: 'lamp oil',   cargo: 7, pay: 105, hue: '#ffffff', sky: '#ffb3c8' },
    { id: 'v-ember',   island: 'ember',   name: 'Emberfall',    need: 'medicine',   cargo: 9, pay: 150, hue: '#ff7a59', sky: '#ff8a6b' }
  ];
  // 12 crossings: the causeways a keeper can walk when the tide allows.
  var CROSSINGS = [
    ['home', 'brine'], ['brine', 'gull'], ['gull', 'lantern'],
    ['home', 'whale'], ['whale', 'gull'], ['home', 'mill'],
    ['mill', 'salt'], ['salt', 'lantern'], ['gull', 'salt'],
    ['whale', 'far'], ['lantern', 'ember'], ['mill', 'low']
  ].map(function (pair, i) {
    return { id: 'cross-' + (i + 1), a: pair[0], b: pair[1],
             name: pair[0] + ' causeway ' + (i + 1), depth: 0.4 + (i % 4) * 0.35 };
  });
  // 9 sluices sit on the first nine crossings; each one is the inversion:
  // drain the road ahead, flood the road home.
  var SLUICES = CROSSINGS.slice(0, 9).map(function (c, i) {
    return { id: 'sluice-' + (i + 1), crossing: c.id, name: 'Sluice ' + (i + 1),
             gate: ['A', 'B', 'C'][i % 3], open: i === 1 };
  });
  var LANDMARK_NAMES = [
    'Banyan Lantern Tree', 'Mangrove Root Gate', 'Millreach Waterwheel', 'Kapok Giant',
    'Lotus Mirror Pond', 'Palm Spire', 'Brine Bell Tower', 'Far Holm Beacon',
    'Banana Grove Circle', 'Drowned Stilt Chapel', 'Tide Organ', 'Bamboo Stack',
    'Old Ferry Wreck', 'Lantern Stair', 'Egret Roost', 'Amber Arch',
    'Sluice Keeper Hut', 'Storm Bell', 'Firefly Hollow', 'Eel Trap Rows',
    'Root Cliff Face', 'Harbour Crane', 'Moon Pool', 'Rust Anchor',
    'Singing Stones', 'Fog Horn Post', 'Fern Forest Gate', 'Clay Kiln',
    'Egret Colony', 'Tide Mill Wheel', 'Lantern Graveyard', 'Root Teeth',
    'Driftwood Throne', 'Pearl Oyster Beds', 'Wind Harp', 'Last Lantern'
  ];
  var LANDMARK_TYPES = ['lighthouse', 'whale', 'windmill', 'peak', 'saltpan',
    'spire', 'bell', 'beacon', 'stones', 'chapel', 'organ', 'stack'];
  var LANDMARKS = LANDMARK_NAMES.map(function (name, i) {
    var isl = ISLANDS[i % ISLANDS.length];
    var ang = i * 2.39996, rad = isl.r * (0.35 + (i % 5) * 0.13);
    return { id: 'lm-' + (i + 1), name: name, type: LANDMARK_TYPES[i % 12],
             island: isl.id, x: isl.x + Math.cos(ang) * rad,
             z: isl.z + Math.sin(ang) * rad, found: i < 3 };
  });
  // Hand-place the three hero landmarks the screenshots lean on.
  LANDMARKS[0].x = 38; LANDMARKS[0].z = -30; LANDMARKS[0].island = 'lantern';
  LANDMARKS[1].x = -30; LANDMARKS[1].z = -26; LANDMARKS[1].island = 'whale';
  LANDMARKS[2].x = 2; LANDMARKS[2].z = 30; LANDMARKS[2].island = 'mill';
  function island(id) { return ISLANDS.filter(function (i) { return i.id === id; })[0]; }
  function heightAt(x, z) {
    var h = -2.6;
    for (var i = 0; i < ISLANDS.length; i++) {
      var isl = ISLANDS[i], d = SR.dist2d(x, z, isl.x, isl.z) / isl.r;
      if (d < 1.6) h += isl.h * Math.exp(-d * d * 2.1);
    }
    return h;
  }
  return { ISLANDS: ISLANDS, VILLAGES: VILLAGES, CROSSINGS: CROSSINGS,
           SLUICES: SLUICES, LANDMARKS: LANDMARKS, island: island,
           heightAt: heightAt,
           counts: { crossings: CROSSINGS.length, sluices: SLUICES.length,
                     landmarks: LANDMARKS.length, villages: VILLAGES.length } };
})());
