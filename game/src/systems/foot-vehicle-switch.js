// E near the skiff boards it; E near a dock steps ashore. Two real
// ways to cross the world, both playable.
SR.register('foot-vehicle-switch', {
  trySwitch: function (ctx) {
    var st = ctx.state, k = ctx.refs.keeper.position, s = ctx.refs.skiff.position;
    if (st.mode === 'foot' && SR.dist2d(k.x, k.z, s.x, s.z) < 9) {
      st.mode = 'sail'; ctx.toast('Under sail — WASD steers, E steps ashore');
      SR.get('procedural-bells').play(ctx, 660);
      return true;
    }
    if (st.mode === 'sail') {
      st.mode = 'foot';
      k.set(s.x + 3.5, 0, s.z + 3.5);
      ctx.toast('Ashore. The causeways are yours on foot.');
      return true;
    }
    return false;
  }
});
