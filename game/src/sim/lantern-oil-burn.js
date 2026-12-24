// Lantern oil is the soft clock: exploring burns it, villages refill it.
SR.register('lantern-oil-burn', {
  burn: function (state, dt, lit) { state.oil = Math.max(0, state.oil - dt * (lit ? 0.55 : 0.08)); return state.oil; }, refill: function (state, village) { state.oil = Math.min(100, state.oil + 34); return village.name + ' refills your lantern'; }
});
