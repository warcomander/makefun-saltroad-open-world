// SALTROAD boot: renderer, world pipeline (every registered builder
// runs), movement, interactions, shot staging, HUD refresh.
(function () {
  var params = new URLSearchParams(location.search);
  var shot = params.get('shot');
  var renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.NeutralToneMapping || THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  document.getElementById('gl').appendChild(renderer.domElement);
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 700);
  camera.position.set(-56, 14, 44);
  var ctx = {
    scene: scene, camera: camera, renderer: renderer,
    hud: document.getElementById('hud'), refs: {}, keys: {},
    state: SR.get('state-machine').fresh(), muted: false, shotMode: !!shot,
    routes: SR.get('route-matrix-288').build()
  };
  ctx.toast = function (text) { SR.get('toast-discovery').show(ctx, text); };
  ctx.refreshHud = function () {
    SR.get('hud-task-chip').refresh(ctx);
    SR.get('hud-gauges').refresh(ctx);
    SR.get('minimap-matches-world').draw(ctx);
    SR.get('compass-strip').refresh(ctx);
  };
  ctx.placeKeeper = function (x, z, yaw, y) {
    var d = SR.get('world-data');
    ctx.state.keeperY = (y !== undefined) ? y : Math.max(d.heightAt(x, z), 0.55);
    ctx.refs.keeper.position.set(x, ctx.state.keeperY, z);
    ctx.refs.keeper.rotation.y = yaw || 0;
    ctx.state.routeTrace.push([x, z]);
  };
  ctx.placeSkiff = function (x, z, yaw) {
    ctx.refs.skiff.position.set(x, 0.32, z);
    ctx.refs.skiff.rotation.y = yaw || 0;
  };
  ctx.setCam = function (pos, look) {
    ctx.state.shotCam = true;
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(look[0], look[1], look[2]);
  };
  ctx.routePoints = function (village) {
    var d = SR.get('world-data');
    var path = SR.get('crossing-graph').pathHome(village.island);
    var pts = [[ctx.refs.keeper.position.x, ctx.refs.keeper.position.z]];
    path.forEach(function (id) { var i = d.island(id); pts.push([i.x, i.z]); });
    return pts;
  };
  ctx.interact = function () {
    var k = ctx.refs.keeper.position;
    var nearSluice = null;
    Object.keys(ctx.refs.sluices || {}).forEach(function (id) {
      var s = ctx.refs.sluices[id];
      if (SR.dist2d(k.x, k.z, s.x, s.z) < 11) nearSluice = id;
    });
    if (nearSluice && ctx.state.mode === 'foot') {
      ctx.state.nearSluice = nearSluice;
      SR.get('your-call-cards').open(ctx);
      SR.get('procedural-bells').play(ctx, 520);
      return;
    }
    SR.get('foot-vehicle-switch').trySwitch(ctx);
  };
  ctx.chooseCall = function (id) {
    var st = ctx.state;
    SR.get('your-call-cards').close(ctx);
    SR.get('state-machine').setPhase(ctx, 'explore');
    if (id === 'drain') {
      var sluiceId = st.nearSluice || 'sluice-2';
      SR.get('sluice-flood-ledger').apply(st, sluiceId);
      SR.get('sluice-gates').setOpen(ctx, sluiceId, true);
      SR.get('causeway-ribbons').setFlooded(ctx, st.drained, false);
      SR.get('causeway-ribbons').setBanked(ctx, st.drained, true);
      SR.get('causeway-ribbons').setFlooded(ctx, st.floodedHome, true);
      st.hour += 0.7; st.oil = Math.max(0, st.oil - 6);
      ctx.toast('Drained ahead. The road home is under water now.');
      SR.get('procedural-bells').play(ctx, 392);
    } else if (id === 'wait') {
      st.hour += 2; st.tide = (st.tide + 1) % 6;
      ctx.toast('You wait. The tide turns; daylight thins.');
    } else {
      st.mode = 'sail'; st.hull = Math.max(0, st.hull - 18);
      ctx.toast('Rough water! Fast, and the hull pays for it.');
      SR.get('procedural-bells').play(ctx, 740);
    }
    ctx.refreshHud();
  };
  // Run every registered builder: the whole pipeline lights up.
  SR.builders.forEach(function (pair) { pair[1].build(ctx); });
  ctx.placeKeeper(-38, 22, 2.4);
  ctx.placeSkiff(-31, 33, 2.2);
  var SHOTS = { cover: 'shot-cover-crisis', whale: 'shot-whale-discovery',
    sluice: 'shot-sluice-call', debrief: 'shot-debrief-arrival' };
  if (shot && SHOTS[shot]) {
    SR.get(SHOTS[shot]).stage(ctx);
  } else if (shot === 'board') {
    ctx.state.task = SR.get('world-data').VILLAGES[0];
    ctx.placeKeeper(-23, 13.5, 2.25); ctx.placeSkiff(-3, 17, 2.7);
    ctx.setCam([-31.5, 6.2, 23.5], [18, 2.5, -22]);
    SR.get('mission-board-cards').open(ctx);
  } else if (shot === 'atlas') {
    ctx.state.task = SR.get('world-data').VILLAGES[0];
    ctx.placeKeeper(-23, 13.5, 2.25); ctx.placeSkiff(-3, 17, 2.7);
    ctx.setCam([-31.5, 6.2, 23.5], [18, 2.5, -22]);
    SR.get('atlas-map').toggle(ctx);
  } else {
    ctx.state.task = SR.get('world-data').VILLAGES[0];
    SR.get('lantern-route-ribbon').drawRoute(ctx, ctx.routePoints(ctx.state.task));
    SR.get('mission-board-cards').open(ctx);
  }
  if (shot) { var hintEl = document.getElementById('hint');
    if (hintEl) hintEl.style.display = 'none'; }
  ctx.refreshHud();
  var clock = new THREE.Clock(), hudTimer = 0, frozen = shot ? 2.4 : null;
  function move(dt) {
    var st = ctx.state;
    if (st.phase === 'call' || st.phase === 'debrief') { st.moving = false; return; }
    var ax = SR.get('input-keys-mouse').axis(ctx);
    st.moving = !!(ax.x || ax.z);
    if (!st.moving) return;
    var yaw = st.camYaw;
    var fwdX = Math.sin(yaw), fwdZ = Math.cos(yaw);
    var rightX = Math.cos(yaw), rightZ = -Math.sin(yaw);
    var mx = fwdX * ax.z + rightX * ax.x, mz = fwdZ * ax.z + rightZ * ax.x;
    var len = Math.sqrt(mx * mx + mz * mz) || 1; mx /= len; mz /= len;
    var d = SR.get('world-data');
    if (st.mode === 'sail') {
      var sp = SR.get('skiff-wind-trim').speed(st, Math.atan2(mx, mz)) * dt;
      ctx.refs.skiff.position.x = SR.clamp(ctx.refs.skiff.position.x + mx * sp, -95, 95);
      ctx.refs.skiff.position.z = SR.clamp(ctx.refs.skiff.position.z + mz * sp, -95, 95);
      ctx.refs.skiff.rotation.y = Math.atan2(mx, mz);
      ctx.refs.keeper.position.set(ctx.refs.skiff.position.x,
        ctx.state.keeperY = 1.55, ctx.refs.skiff.position.z);
      ctx.refs.keeper.rotation.y = Math.atan2(mx, mz);
      SR.get('skiff-wind-trim').roughDamage(st, dt);
    } else {
      var k = ctx.refs.keeper.position;
      var groundH = d.heightAt(k.x, k.z);
      var inWater = groundH < 0.45;
      var foot = 11 * st.footSpeed * (inWater ? 0.45 * st.floodSpeed : 1)
        * SR.get('cargo-weight-drag').speedFactor(st.cargo);
      k.x = SR.clamp(k.x + mx * foot * dt, -95, 95);
      k.z = SR.clamp(k.z + mz * foot * dt, -95, 95);
      st.keeperY = Math.max(d.heightAt(k.x, k.z), 0.5);
      ctx.refs.keeper.rotation.y = Math.atan2(mx, mz);
      SR.get('lantern-oil-burn').burn(st, dt * st.oilBurn, true);
    }
    SR.get('save-route-trace').record(ctx);
    var found = SR.get('discovery-log').check(st,
      ctx.refs.keeper.position.x, ctx.refs.keeper.position.z);
    if (found) {
      ctx.toast('Landmark found: ' + found.name + ' (' + st.found + '/36)');
      SR.get('procedural-bells').play(ctx, 990);
    }
    SR.get('task-delivery').check(ctx);
  }
  var frameCount = 0;
  function frame() {
    frameCount += 1;
    if (frozen === null || frameCount < 9) requestAnimationFrame(frame);
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = frozen !== null ? frozen : clock.elapsedTime;
    if (frozen === null) {
      move(dt);
      SR.get('day-cycle').advance(ctx, dt);
      hudTimer += dt;
      if (hudTimer > 0.25) { hudTimer = 0; ctx.refreshHud(); }
    }
    SR.updaters.forEach(function (pair) { pair[1].update(ctx, t); });
    renderer.render(scene, camera);
    if (!window.__gameState) {
      window.__gameState = { phase: ctx.state.phase, mode: ctx.state.mode,
        modules: SR.touched.length, routes: ctx.routes.length,
        landmarks: SR.get('world-data').counts.landmarks,
        sluices: SR.get('world-data').counts.sluices,
        crossings: SR.get('world-data').counts.crossings,
        contracts: SR.get('contract-ledger-24').all().length,
        districts: SR.get('district-registry').count,
        villagers: SR.get('villager-roster-36').all().length,
        touched: SR.touched.slice() };
    }
  }
  frame();
  window.__saltroad = ctx;
  addEventListener('resize', function () {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
})();
