// Shot 2 DISCOVERY: keeper big under the mangrove root gate (roots frame the
// shot), Whalebone village + task below, flooded road home left,
// skiff waiting. The inversion from a second angle. Bright azure
// day sky; HUD mid-journey (oil 64, daylight 63, 11/36, 1/6 lit).
SR.register('shot-whale-discovery', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[3]; ctx.state.cargo = 8;
    ctx.state.floodedHome = 'cross-4'; ctx.state.drained = 'cross-5';
    ctx.state.moving = true;
    ctx.state.day = 1; ctx.state.tide = 3; ctx.state.wind = 1;
    ctx.state.oil = 64; ctx.state.hull = 84; ctx.state.daylight = 63;
    ctx.state.salvage = 79; ctx.state.found = 11;
    ctx.state.delivered = ['v-brine'];
    SR.get('sky-sunset').setMood(ctx, 'day');
    ctx.placeKeeper(-40, -15.5, -0.5, 2.6);
    ctx.placeSkiff(-22, -12, 1.9);
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.setCam([-52.5, 9.0, -1.5], [-27, 4.0, -27]);
    SR.get('hud-banner').setDestination(ctx, 'Rootgate', 230);
    SR.get('hud-banner').setInversion(ctx,
      'THE ROAD HOME IS <b>UNDER WATER</b>');
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-40, -15.5], [-34, -20], [-30, -24], [-18, -17], [-6, -12], [8, -7], [22, -15], [37, -25]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-1', false);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-4', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-5', false);
    ctx.toast('Landmark found: Mangrove Root Gate (11/36) — +tide chart');
    ctx.refreshHud();
  }
});
