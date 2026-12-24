// WASD + mouse drag orbit + E interact + M mute + B board + T atlas.
SR.register('input-keys-mouse', {
  build: function (ctx) {
    ctx.keys = {};
    window.addEventListener('keydown', function (e) {
      ctx.keys[e.key.toLowerCase()] = true;
      if (e.key.toLowerCase() === 'm') SR.get('mute-toggle').toggle(ctx);
      if (e.key.toLowerCase() === 'b') SR.get('mission-board-cards').toggle(ctx);
      if (e.key.toLowerCase() === 't') SR.get('atlas-map').toggle(ctx);
      if (e.key.toLowerCase() === 'e') ctx.interact();
      if (['1', '2', '3'].indexOf(e.key) >= 0 && ctx.state.phase === 'call')
        ctx.chooseCall(['drain', 'wait', 'sail'][Number(e.key) - 1]);
    });
    window.addEventListener('keyup', function (e) {
      ctx.keys[e.key.toLowerCase()] = false;
    });
    var dragging = false, lx = 0;
    window.addEventListener('mousedown', function (e) { dragging = true; lx = e.clientX; });
    window.addEventListener('mouseup', function () { dragging = false; });
    window.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      ctx.state.camYaw -= (e.clientX - lx) * 0.005; lx = e.clientX;
    });
  },
  axis: function (ctx) {
    var k = ctx.keys, x = 0, z = 0;
    if (k['w'] || k['arrowup']) z += 1;
    if (k['s'] || k['arrowdown']) z -= 1;
    if (k['a'] || k['arrowleft']) x -= 1;
    if (k['d'] || k['arrowright']) x += 1;
    return { x: x, z: z };
  }
});
