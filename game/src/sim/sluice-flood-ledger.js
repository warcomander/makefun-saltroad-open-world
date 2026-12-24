// The inversion ledger: draining ahead floods the road home, always.
SR.register('sluice-flood-ledger', {
  apply: function (state, sluiceId) { var d = SR.get('world-data');
    var sluice = d.SLUICES.filter(function (s) { return s.id === sluiceId; })[0];
    state.drained = sluice.crossing;
    var home = d.CROSSINGS.filter(function (c) { return c.a === 'home' || c.b === 'home'; });
    state.floodedHome = home.filter(function (c) { return c.id !== sluice.crossing; })[0].id;
    state.ledger.push(sluice.name + ': drained ' + state.drained + ', flooded ' + state.floodedHome);
    return state; }
});
