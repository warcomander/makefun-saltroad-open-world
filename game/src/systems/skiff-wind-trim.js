// Sailing feel: wind trim multiplies speed, rough water costs hull.
SR.register('skiff-wind-trim', {
  speed: function (state, heading) {
    return 13 * state.sailSpeed * SR.get('wind-rose').trim(state.wind, heading)
      * SR.get('cargo-weight-drag').speedFactor(state.cargo);
  },
  roughDamage: function (state, dt) {
    if (state.tide >= 3) state.hull = Math.max(0, state.hull - dt * 1.6);
    return state.hull;
  }
});
