// Hours pass, tides turn, day 3 brings the storm that ends the run.
// The sky mood follows the clock: sunrise -> day -> dusk, and the
// day-3 storm closes the fog in with rain over the keeper.
SR.register('day-cycle', {
  advance: function (ctx, dt) {
    var st = ctx.state;
    st.hour += dt * 0.05;
    if (st.hour >= 24) { st.hour = 7; st.day += 1; }
    st.tide = Math.floor(st.hour / 4) % 6;
    st.daylight = SR.clamp(100 - Math.max(0, st.hour - 8) * 7, 6, 100);
    if (st.day > 3) { st.day = 3; ctx.toast('The storm is here — last crossings!'); }
    var mood = st.day >= 3 ? 'storm'
      : st.hour >= 16.5 ? 'dusk'
      : st.hour >= 10 ? 'day' : 'sunset';
    if (mood !== st.mood) {
      SR.get('sky-sunset').setMood(ctx, mood);
      if (mood === 'storm') {
        var k = ctx.refs.keeper.position;
        SR.get('storm-weather').showStorm(ctx, k.x, k.z);
      }
    }
  }
});
