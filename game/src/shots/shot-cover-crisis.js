// Shot 1 COVER: keeper foreground-left striding the dry causeway
// toward Lantern Head, body angled across the road and face turned
// 3/4 to camera (beard + raised lantern read at thumbnail size),
// flat orange route discs leading diagonally to the whole lighthouse
// under the banner, skiff waiting right. One inversion, slim HUD.
SR.register('shot-cover-crisis', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    var ct = SR.get('contract-ledger-24').forVillage('v-lantern')[0];
    ctx.state.task = d.VILLAGES[0]; ctx.state.cargo = ct.cargo;
    ctx.state.cargoType = ct.cargoType; ctx.state.contractPay = ct.pay;
    ctx.state.floodedHome = 'cross-2'; ctx.state.drained = 'cross-3';
    ctx.state.mode = 'foot'; ctx.state.moving = true;
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.placeKeeper(16.4, -7.8, 0.45, 1.5);
    ctx.refs.keeper.scale.setScalar(1.82);
    ctx.refs.keeper.rotation.x = 0.07;
    ctx.refs.keeperHead.rotation.y = -0.3;
    ctx.placeSkiff(35.5, 7.5, 2.55);
    ctx.refs.skiff.scale.setScalar(0.82);
    ctx.setCam([8.8, 7.4, 8.2], [25, 9.0, -19]);
    ctx.toast('Flooded behind you. Dry causeway ahead — Lantern Head waits.');
    SR.get('sluice-gates').setOpen(ctx, 'sluice-3', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[19, -9.5], [22, -11], [26, -14], [30, -17], [34, -20.5], [37, -24]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-2', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-3', false);
    // held-back flood deep blue on the far flank, dry sand flat on
    // the near flank: the inversion is in the water, not just text
    SR.get('causeway-ribbons').setBanked(ctx, 'cross-3', true);
    ctx.refreshHud();
  }
});
