// Shot 4 DEBRIEF: keeper arrived among celebrating villagers under
// the lit Lantern Head lamp, face turned to camera, flat orange
// route discs traced behind him, atlas + grade + pictured refit in
// a compact right-edge panel. No sluice/tree between camera and him.
SR.register('shot-debrief-arrival', {
  stage: function (ctx) {
    var d = SR.get('world-data');
    ctx.state.task = d.VILLAGES[0];
    ctx.state.cargoType = 'lamp oil'; ctx.state.contractPay = 118;
    ctx.state.delivered = ['v-brine', 'v-lantern'];
    ctx.state.salvage = 168; ctx.state.found = 17; ctx.state.hull = 76;
    ctx.state.day = 2; ctx.state.daylight = 10; ctx.state.oil = 58;
    ctx.state.tide = 4; ctx.state.wind = 2;
    SR.get('sky-sunset').setMood(ctx, 'night');
    ctx.state.grade = { score: 87, band: 'GOLD' };
    ctx.state.ledger = ['Sluice 3: drained cross-3, flooded cross-2'];
    ctx.state.routeTrace = [[-42, 26], [-30, 17], [-16, 8], [-4, 1],
      [8, -6], [22, -16], [38, -26]];
    ctx.state.mode = 'foot'; ctx.state.moving = true;
    ctx.placeKeeper(20.6, -7.6, 0.1, 1.9);
    ctx.refs.keeper.scale.setScalar(1.92);
    // celebration villagers: bigger, arc clear of the sluice frame
    [[23.5,-9.5],[27.5,-10.5],[30.5,-14.5],[24.5,-15.5],[33,-18]].forEach(function(p,i){
      var v=ctx.refs.villagers[i]; if(!v) return;
      v.position.set(p[0], Math.max(d.heightAt(p[0],p[1]),0.55), p[1]);
      v.userData.baseY=v.position.y; v.scale.setScalar(1.95); v.rotation.y=-0.8;
    });
    ctx.refs.keeper.rotation.x = 0.06;
    ctx.refs.keeperHead.rotation.y = -0.45;
    ctx.placeSkiff(14.5, -1.5, 2.4); ctx.refs.skiff.scale.setScalar(0.8);
    ctx.setCam([10.2, 7.6, 3.8], [29, 10.4, -20]);
    SR.get('hud-banner').setInversion(ctx, 'LANTERN HEAD IS <b>LIT</b>');
    SR.get('lantern-route-ribbon').drawRoute(ctx,
      [[19.5, -6.5], [23, -10], [26.5, -13.5], [30, -16.5], [33.5, -20], [36.5, -24]]);
    ['minimap-wrap', 'compass', 'dest-pill'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    var lampLight = new THREE.PointLight(0xffb84d, 2.0, 34);
    lampLight.position.set(20.6, 7.0, -7.6); ctx.scene.add(lampLight);
    var lampLight2 = new THREE.PointLight(0xffc98a, 1.4, 40);
    lampLight2.position.set(38, 24, -26); ctx.scene.add(lampLight2);
    SR.get('debrief-panel').show(ctx);
    SR.get('state-machine').setPhase(ctx, 'debrief');
    ctx.refreshHud();
  }
});
