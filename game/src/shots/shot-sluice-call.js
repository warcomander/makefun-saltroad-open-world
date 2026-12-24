// Shot 3 YOUR CALL: keeper big foreground-left at the sluice gate,
// water rushing, three enlarged pictured options with honest costs
// below. Gameplay decision, not a menu screen.
SR.register('shot-sluice-call', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[0]; ctx.state.cargo = 6;
    ctx.state.floodedHome = 'cross-1';
    ctx.placeKeeper(-25.5, 26, -0.1, 1.15);
    ctx.placeSkiff(-7, 39, 2.9);
    ctx.setCam([-33.5, 7.0, 37.5], [-8, 2.5, 19]);
    SR.get('sluice-gates').setOpen(ctx, 'sluice-6', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-25, 25], [-19.5, 22.5], [-10, 25.5], [0, 29], [2, 30]]);
    SR.get('your-call-cards').open(ctx);
    ctx.toast('Sluice 6 — your call.');
    ctx.refreshHud();
  }
});
