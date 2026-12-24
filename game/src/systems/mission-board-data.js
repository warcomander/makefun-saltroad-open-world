// Contracts from village needs: cargo, pay, route risk, weakness note.
SR.register('mission-board-data', {
  contracts: function (state) {
    return SR.get('world-data').VILLAGES.map(function (v) {
      return { village: v, done: state.delivered.indexOf(v.id) >= 0,
        note: v.cargo >= 7 ? 'heavy cargo: slow, grounds shallow'
                           : 'light cargo: quick crossing' };
    });
  },
  accept: function (ctx, village) {
    ctx.state.task = village; ctx.state.cargo = village.cargo;
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.toast('Carry ' + village.need + ' to ' + village.name);
    SR.get('lantern-route-ribbon').drawRoute(ctx, ctx.routePoints(village));
  }
});
