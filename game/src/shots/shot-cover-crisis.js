// Shot 1 COVER: keeper 3/4 front-left, lantern raised, dry curved
// causeway + lantern ribbon sweeping to the lighthouse, flooded
// road home with tilted posts on the left, skiff right foreground.
SR.register('shot-cover-crisis', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[0]; ctx.state.cargo = 6;
    ctx.state.floodedHome = 'cross-2'; ctx.state.drained = 'cross-3';
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.placeKeeper(7, -2.5, 0.0, 1.35);
    ctx.placeSkiff(18.5, 7, 2.55);
    ctx.setCam([1.0, 8.2, 14.5], [20.5, 1.4, -18]);
    SR.get('sluice-gates').setOpen(ctx, 'sluice-3', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[7, -2.5], [13, -5], [19, -8.5], [26.3, -11], [32.8, -17.5], [37, -25]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-1', false);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-2', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-3', false);
    ctx.toast('Flooded behind you. Dry causeway ahead — Lantern Head waits.');
    ctx.refreshHud();
  }
});
