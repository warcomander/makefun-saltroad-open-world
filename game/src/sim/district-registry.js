// Six named districts partition the archipelago. Every island belongs
// to exactly one district; each district carries a sailing/foot perk
// and a hazard, so route choice is also district choice. The minimap
// tints islands by district and the atlas names them.
SR.register('district-registry', (function () {
  var DISTRICTS = [
    { id: 'd-keeper', name: 'Keeper Shoals', islands: ['home', 'far'],
      perk: 'lantern oil burns 20% slower', hazard: 'fog banks hide posts',
      tint: '#e8b34d', oilBurn: 0.8, sail: 1.0, foot: 1.0 },
    { id: 'd-brine', name: 'Brine Flats', islands: ['brine', 'whale'],
      perk: 'medicine pays +15 salvage', hazard: 'eel traps slow the skiff',
      tint: '#7fd4c1', oilBurn: 1.0, sail: 0.92, foot: 1.05 },
    { id: 'd-gull', name: 'Gull Reaches', islands: ['gull', 'low'],
      perk: 'tailwinds: +12% row speed', hazard: 'gulls steal loose cargo',
      tint: '#8fd0e8', oilBurn: 1.0, sail: 1.12, foot: 1.0 },
    { id: 'd-lantern', name: 'Lantern Crown', islands: ['lantern'],
      perk: 'route ribbon reaches twice as far', hazard: 'storm surge floods early',
      tint: '#ffb347', oilBurn: 1.1, sail: 1.0, foot: 1.08 },
    { id: 'd-mill', name: 'Waterwheel Terraces', islands: ['mill', 'salt'],
      perk: 'dry causeways: +10% foot speed', hazard: 'lotus ponds glare at noon',
      tint: '#f2d38a', oilBurn: 1.0, sail: 0.95, foot: 1.1 },
    { id: 'd-ember', name: 'Ember Wilds', islands: ['ember'],
      perk: 'salvage caches pay double', hazard: 'ash squalls cut hull',
      tint: '#ff7a59', oilBurn: 1.15, sail: 1.05, foot: 0.95 }
  ];
  function ofIsland(islandId) {
    for (var i = 0; i < DISTRICTS.length; i++) {
      if (DISTRICTS[i].islands.indexOf(islandId) >= 0) return DISTRICTS[i];
    }
    return DISTRICTS[0];
  }
  function ofVillage(village) { return ofIsland(village.island); }
  // District modifiers actually multiply the movement/economy numbers.
  function applyTo(state, district) {
    state.district = district.id;
    state.oilBurn = district.oilBurn;
    state.sailSpeed = district.sail;
    state.footSpeed = district.foot;
    return district;
  }
  return { DISTRICTS: DISTRICTS, ofIsland: ofIsland,
           ofVillage: ofVillage, applyTo: applyTo,
           count: DISTRICTS.length };
})());
