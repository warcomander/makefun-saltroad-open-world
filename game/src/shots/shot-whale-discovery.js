// Shot 2 DISCOVERY: keeper big on the whale ribs (ribs frame the
// shot), Whalebone village + task below, flooded road home left,
// skiff waiting. The inversion from a second angle.
SR.register('shot-whale-discovery', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[3]; ctx.state.cargo = 8; ctx.state.found = 11;
    ctx.state.floodedHome = 'cross-4'; ctx.state.drained = 'cross-5';
    ctx.placeKeeper(-37, -31.5, -0.85, 6.0);
    ctx.placeSkiff(-26, -14, 1.1);
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.setCam([-52, 11.0, -16.5], [-34, 7.2, -30]);
    SR.get('hud-banner').setInversion(ctx,
      'THE ROAD HOME IS <b>UNDER WATER</b>');
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-34, -29], [-20, -20], [-6, -13], [8, -6], [24, -16], [37, -25]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-1', false);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-4', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-5', false);
    ctx.toast('Landmark found: Whale Rib Arch (11/36) — +tide chart');
    ctx.refreshHud();
  }
});
