// Every refit has a written weakness; no free power.
SR.register('upgrade-tradeoffs', {
  OPTIONS: [
    { id: 'big-sail', name: 'Long Oars', price: 60, gain: '+35% row speed', weakness: 'hull strains (-hull)' },
    { id: 'deep-hull', name: 'Deep Hull', price: 55, gain: '+4 cargo, steadier', weakness: 'grounds in shallows' },
    { id: 'bright-lantern', name: 'Bright Lantern', price: 45, gain: 'route reaches farther', weakness: 'burns oil 2x fast' },
    { id: 'salt-boots', name: 'Salt Boots', price: 40, gain: 'walk flooded roads faster', weakness: 'heavy on dry stone (-foot speed)' }],
  apply: function (state, id) { state.upgrades.push(id);
    if (id === 'big-sail') { state.sailSpeed *= 1.35; state.hull -= 12; }
    if (id === 'deep-hull') { state.cargoCap += 4; state.draft += 1; }
    if (id === 'bright-lantern') { state.ribbonRange *= 1.6; state.oilBurn *= 2; }
    if (id === 'salt-boots') { state.floodSpeed *= 1.5; state.footSpeed *= 0.9; }
    return state; }
});
