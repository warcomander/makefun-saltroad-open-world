// Shot 3 YOUR CALL: keeper on foot at the big sluice gate, body
// angled across the causeway and face turned 3/4 to camera, dry
// road + windmill ahead, three compact pictured options with honest
// costs along the bottom (<=28% of frame height).
SR.register('shot-sluice-call', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    var ct = SR.get('contract-ledger-24').forVillage('v-mill')[0];
    ctx.state.task = d.VILLAGES[2]; ctx.state.cargo = ct.cargo;
    ctx.state.cargoType = ct.cargoType; ctx.state.contractPay = ct.pay;
    ctx.state.floodedHome = 'cross-1';
    ctx.state.day = 3; ctx.state.daylight = 34;
    ctx.state.oil = 41; ctx.state.hull = 63; ctx.state.found = 17;
    ctx.state.tide = 5; ctx.state.wind = 0;
    ctx.state.mode = 'foot'; ctx.state.moving = true;
    SR.get('sky-sunset').setMood(ctx, 'storm');
    SR.get('hud-banner').setInversion(ctx,
      'OPEN THE SLUICE, <b>FLOOD THE ROAD HOME</b>');
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.placeKeeper(-25.5, 29.5, 0.25, 1.25);
    ctx.refs.keeper.scale.setScalar(1.8);
    ctx.refs.keeper.rotation.x = 0.06;
    ctx.refs.keeperHead.rotation.y = -0.45;
    ctx.placeSkiff(-6, 44, 2.9);
    ctx.setCam([-38.5, 8.6, 43.5], [-13, 6.2, 22]);
    SR.get('sluice-gates').setOpen(ctx, 'sluice-6', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-22.5, 25.5], [-16, 25], [-8, 26.5], [0, 29.5], [2, 30]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-1', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-6', false);
    SR.get('storm-weather').showStorm(ctx, -22, 28);
    SR.get('storm-weather').showWave(ctx, 'sluice-6');
    var lampLight = new THREE.PointLight(0xffb84d, 1.5, 30);
    lampLight.position.set(-25.5, 6.5, 29.5); ctx.scene.add(lampLight);
    ctx.toast('Storm surge! Wave through!');
    SR.get('your-call-cards').open(ctx);
    ctx.refreshHud();
  }
});
