// Top banner: game name + the one inversion, readable at 128px.
SR.register('hud-banner', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'banner'; el.className = 'panel';
    el.innerHTML = '<div class="game-name">S A L T R O A D</div>' +
      '<div class="inversion">DRAIN A CAUSEWAY, <b>FLOOD THE ROAD HOME</b></div>';
    ctx.hud.appendChild(el); ctx.refs.banner = el;
  },
  setInversion: function (ctx, html) {
    ctx.refs.banner.querySelector('.inversion').innerHTML = html;
  }
});
