// Shot 3 YOUR CALL: keeper big foreground-left at the sluice gate,
// water rushing, three enlarged pictured options with honest costs
// below. Gameplay decision, not a menu screen. Storm sky + rain +
// flood wave; HUD worn down (oil 41, daylight 34, 17/36, 2/6 lit).
SR.register('shot-sluice-call', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[2]; ctx.state.cargo = 5;
    ctx.state.floodedHome = 'cross-1';
    ctx.state.day = 2; ctx.state.tide = 5; ctx.state.wind = 0;
    ctx.state.oil = 41; ctx.state.hull = 63; ctx.state.daylight = 34;
    ctx.state.salvage = 112; ctx.state.found = 17;
    ctx.state.delivered = ['v-brine', 'v-whale'];
    SR.get('sky-sunset').setMood(ctx, 'storm');
    SR.get('hud-banner').setDestination(ctx, 'Millreach', 190);
    SR.get('hud-banner').setInversion(ctx,
      'OPEN THE SLUICE, <b>FLOOD THE ROAD HOME</b>');
    ctx.placeKeeper(-25.5, 26, -0.45, 1.15);
    ctx.placeSkiff(-7, 39, 2.9);
    ctx.setCam([-38.5, 9.0, 42.5], [-8, 2.5, 19]);
    SR.get('sluice-gates').setOpen(ctx, 'sluice-6', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-25, 25], [-19.5, 22.5], [-10, 25.5], [0, 29], [2, 30]]);
    SR.get('storm-weather').showStorm(ctx, -22, 28);
    SR.get('storm-weather').showWave(ctx, 'sluice-6');
    var lampLight = new THREE.PointLight(0xffb84d, 1.5, 30);
    lampLight.position.set(-25.5, 6.5, 26); ctx.scene.add(lampLight);
    SR.get('your-call-cards').open(ctx);
    ctx.toast('Storm surge! Wave through the sluice — your call.');
    ctx.refreshHud();
  }
});
