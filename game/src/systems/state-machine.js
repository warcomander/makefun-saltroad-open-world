// Game state + phases: board -> explore -> call -> deliver -> debrief.
SR.register('state-machine', {
  fresh: function () {
    return { phase: 'board', mode: 'foot', day: 1, hour: 9, tide: 1, wind: 1,
      oil: 82, hull: 88, salvage: 35, charts: 1, cargo: 6, cargoCap: 10,
      draft: 1, sailSpeed: 1, footSpeed: 1, floodSpeed: 1, ribbonRange: 1,
      oilBurn: 1, daylight: 78, found: 3, delivered: [], upgrades: [],
      ledger: [], task: null, drained: null, floodedHome: null,
      moving: false, keeperY: 0, camYaw: 2.55, shotCam: false,
      routeTrace: [], grade: null };
  },
  setPhase: function (ctx, phase) {
    ctx.state.phase = phase;
    document.body.dataset.phase = phase;
  }
});
