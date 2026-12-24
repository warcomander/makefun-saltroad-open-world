// Shot 2 SAIL UNDER THE ARCH: the skiff under full sail passing
// beneath the giant Whale Rib Arch gate in the channel south-west
// of Whalebone — nested ribs dominate the frame like a gatehouse,
// keeper aboard at the stern large with face + lantern turned 3/4
// to camera, thin foam wake astern, flat orange route discs on
// the water leading through the arch to the Whalebone light.
// No dock, no sluice wheel in the foreground. Task chip,
// destination pill and toast all say the same place.
SR.register('shot-whale-discovery', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    var ct = SR.get('contract-ledger-24').forVillage('v-whale')[0];
    ctx.state.task = d.VILLAGES[3]; ctx.state.cargo = ct.cargo;
    ctx.state.cargoType = ct.cargoType; ctx.state.contractPay = ct.pay;
    ctx.state.found = 11;
    ctx.state.tide = 3; ctx.state.wind = 1;
    ctx.state.floodedHome = 'cross-10'; ctx.state.drained = 'cross-5';
    ctx.state.mode = 'sail'; ctx.state.moving = false;
    SR.get('state-machine').setPhase(ctx, 'explore');
    // heading along the arch spine toward Whalebone (yaw 0.885),
    // hull centred under the biggest rib, mast clear of the apex
    ctx.placeSkiff(-46.0, -39.1, 0.42);
    ctx.refs.skiff.scale.setScalar(1.72);
    ctx.placeKeeper(-47.9, -40.4, -1.5, 2.05);
    ctx.refs.keeper.scale.setScalar(1.85);
    ctx.refs.keeperHead.rotation.y = -0.25;
    ctx.setCam([-62.5, 7.8, -47.5], [-40.5, 5.9, -34.2]);
    SR.get('hud-banner').setInversion(ctx,
      'THE ROAD HOME IS <b>UNDER WATER</b>');
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-43.6, -36.8], [-40.5, -34.7], [-37.4, -32.6], [-34.3, -30.5]],
      'water');
    // the causeway under the arch is the flooded one being sailed
    // over; the Whalebone-gull road beyond stays dry
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-10', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-5', false);
    ctx.toast('Landmark found: Whale Rib Arch (11/36) — +tide chart');
    ctx.refreshHud();
  }
});
