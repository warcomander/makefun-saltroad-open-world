// Top banner: game name + the one inversion, readable at 128px.
SR.register('hud-banner', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'banner'; el.className = 'panel';
    el.innerHTML = '<div class="game-name">S A L T R O A D</div>' +
      '<div class="inversion">DRAIN IT. <b>FLOOD THE ROAD HOME.</b></div>';
    ctx.hud.appendChild(el); ctx.refs.banner = el;
    var pill = document.createElement('div');
    pill.id = 'destpill'; pill.className = 'panel';
    pill.innerHTML = '&#10148; <b>LANTERN HEAD</b> &middot; 280m';
    ctx.hud.appendChild(pill); ctx.refs.destPill = pill;
  },
  setDestination: function (ctx, name, metres) {
    if (ctx.refs.destPill) ctx.refs.destPill.innerHTML =
      '&#10148; <b>' + name.toUpperCase() + '</b> &middot; ' +
      (metres > 0 ? metres + 'm' : 'ARRIVED');
  },
  setInversion: function (ctx, html) {
    ctx.refs.banner.querySelector('.inversion').innerHTML = html;
  }
});
