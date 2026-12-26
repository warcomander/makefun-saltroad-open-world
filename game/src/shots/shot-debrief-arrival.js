// Shot 4 DEBRIEF: keeper + celebrating villagers + lit Lantern
// Head close in the world, traced route + grade + pictured refit
// in a narrow right-edge panel (<=24% of frame width). Bright dusk
// (indigo/magenta, moon + stars, lantern light) — never the empty
// black night frame; HUD at journey end (oil refilled to 58 on
// delivery, daylight 16, 21/36, salvage 168).
SR.register('shot-debrief-arrival', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[0];
    ctx.state.delivered = ['v-brine', 'v-lantern'];
    ctx.state.day = 2; ctx.state.tide = 4; ctx.state.wind = 2;
    ctx.state.oil = 58; ctx.state.hull = 59; ctx.state.daylight = 16;
    ctx.state.salvage = 168; ctx.state.found = 21; ctx.state.moving = true;
    SR.get('sky-sunset').setMood(ctx, 'dusk');
    ctx.state.grade = { score: 87, band: 'GOLD' };
    ctx.state.ledger = ['Sluice 6: drained the Millreach road, flooded the road home'];
    ctx.state.routeTrace = [[-42, 26], [-30, 17], [-16, 8], [-4, 1],
      [8, -6], [22, -16], [38, -26]];
    ctx.placeKeeper(31.8, -16.8, -0.42, 1.7);
    var lampLight = new THREE.PointLight(0xffb84d, 1.8, 34);
    lampLight.position.set(34.2, 7.5, -19.4); ctx.scene.add(lampLight);
    var lampLight2 = new THREE.PointLight(0xffc98a, 1.4, 44);
    lampLight2.position.set(38, 22, -26); ctx.scene.add(lampLight2);
    ctx.placeSkiff(24, -14.5, 2.4);
    ctx.setCam([20.5, 8.6, -2.0], [35.5, 4.5, -24]);
    SR.get('hud-banner').setInversion(ctx, 'LANTERN HEAD IS <b>LIT</b>');
    SR.get('hud-banner').setDestination(ctx, 'Lantern Head', 0);
    SR.get('debrief-panel').show(ctx);
    SR.get('state-machine').setPhase(ctx, 'debrief');
    ctx.refreshHud();
  }
});
