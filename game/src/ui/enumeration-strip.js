// Bottom strip: the title numbers, proven in data, always on screen.
SR.register('enumeration-strip', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'strip'; el.className = 'panel';
    el.innerHTML = '<b>288</b> ROUTES &middot; <b>24</b> CONTRACTS &middot; ' +
      '<b>36</b> LANDMARKS &middot; <b>9</b> SLUICES &middot; <b>12</b> CROSSINGS &middot; ' +
      '<b>6</b> VILLAGES &middot; <b>3</b> DAYS TO THE STORM';
    ctx.hud.appendChild(el);
  }
});
