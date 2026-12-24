// Records the keeper's actual path for the debrief traced route.
SR.register('save-route-trace', {
  record: function (ctx) {
    var k = ctx.refs.keeper.position;
    var last = ctx.state.routeTrace[ctx.state.routeTrace.length - 1];
    if (!last || SR.dist2d(k.x, k.z, last[0], last[1]) > 3.2)
      ctx.state.routeTrace.push([k.x, k.z]);
  }
});
