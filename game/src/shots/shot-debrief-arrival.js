// Shot 4 DEBRIEF: keeper + celebrating villagers + lit Lantern
// Head close in the world, traced route + grade + pictured refit
// in a narrow right-edge panel (<=24% of frame width).
SR.register('shot-debrief-arrival', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[0];
    ctx.state.delivered = ['v-brine', 'v-lantern'];
    ctx.state.salvage = 168; ctx.state.found = 17; ctx.state.hull = 76;
    ctx.state.grade = { score: 87, band: 'GOLD' };
    ctx.state.ledger = ['Sluice 3: drained cross-3, flooded cross-2'];
    ctx.state.routeTrace = [[-42, 26], [-30, 17], [-16, 8], [-4, 1],
      [8, -6], [22, -16], [38, -26]];
    ctx.placeKeeper(34.2, -19.4, 0.65, 2.0);
    ctx.placeSkiff(24, -14.5, 2.4);
    ctx.setCam([26, 9.5, -4], [36.5, 4.0, -24.5]);
    SR.get('hud-banner').setInversion(ctx, 'LANTERN HEAD IS <b>LIT</b>');
    var mm = document.getElementById('minimap-wrap');
    if (mm) mm.style.display = 'none';
    SR.get('debrief-panel').show(ctx);
    SR.get('state-machine').setPhase(ctx, 'debrief');
    ctx.refreshHud();
  }
});
