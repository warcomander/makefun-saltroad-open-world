// Shot 1 COVER (fix R3): ACTION moment — keeper standing on the bow
// of the longboat as it heels through a hard turn on the flood,
// bow spray + V wake, fat orange route tube racing ahead to the
// banyan lantern beam, flooded causeway posts tilting behind.
// Side 3/4 camera: boat+hero dominate the left-centre frame.
SR.register('shot-cover-crisis', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[2]; ctx.state.cargo = 6;
    ctx.state.floodedHome = 'cross-6'; ctx.state.drained = 'cross-7';
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.state.mode = 'sail';
    ctx.state.moving = true;
    ctx.state.day = 1; ctx.state.tide = 2; ctx.state.wind = 1;
    ctx.state.oil = 82; ctx.state.hull = 88; ctx.state.daylight = 82;
    ctx.state.salvage = 35; ctx.state.found = 3; ctx.state.delivered = [];
    SR.get('sky-sunset').setMood(ctx, 'sunset');
    // Boat mid-turn heading NE toward Lantern Head, heeled over.
    ctx.placeSkiff(-18.0, 38.0, 1.94);
    ctx.refs.skiff.scale.setScalar(1.4); ctx.refs.keeper.scale.setScalar(1.68);
    ctx.state.boatHeel = 0.17; ctx.state.boatPitch = -0.05;
    // Keeper on the bow deck, lantern raised, leaning into the turn.
    ctx.placeKeeper(-13.7, 36.3, -0.35, 1.95);
    ctx.refs.keeper.rotation.z = -0.1;
    ctx.setCam([-23.5, 8.0, 56.5], [-9, 2.5, 35]);
    SR.get('hud-banner').setDestination(ctx, 'Millreach', 240);
    SR.get('sluice-gates').setOpen(ctx, 'sluice-3', true);
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[-11, 40.5], [-6, 38], [-2, 34.5], [1, 32], [2, 30]]);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-1', false);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-2', true);
    SR.get('causeway-ribbons').setFlooded(ctx, 'cross-3', false);
    ctx.toast('Riding the flood — road home under water, Millreach ahead.');
    if (ctx.refs.toast) ctx.refs.toast.style.display = 'none';
    ctx.refreshHud();
  }
});
