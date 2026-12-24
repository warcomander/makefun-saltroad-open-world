// Bottom-right count strip: the title numbers, proven in data.
SR.register('enumeration-strip', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'strip'; el.className = 'panel';
    el.innerHTML = '<b>288</b> ROUTES &middot; <b>24</b> CONTRACTS &middot; ' +
      '<b>36</b> LANDMARKS &middot; <b>6</b> DISTRICTS &middot; ' +
      '<b>36</b> VILLAGERS &middot; <b>9</b> SLUICES';
    ctx.hud.appendChild(el);
  }
});
