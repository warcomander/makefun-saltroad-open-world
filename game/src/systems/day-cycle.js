// Hours pass, tides turn, day 3 brings the storm that ends the run.
SR.register('day-cycle', {
  advance: function (ctx, dt) {
    var st = ctx.state;
    st.hour += dt * 0.05;
    if (st.hour >= 24) { st.hour = 7; st.day += 1; }
    st.tide = Math.floor(st.hour / 4) % 6;
    st.daylight = SR.clamp(100 - Math.max(0, st.hour - 8) * 7, 6, 100);
    if (st.day > 3) { st.day = 3; ctx.toast('The storm is here — last crossings!'); }
  }
});
