// Toast line for discoveries and system feedback.
SR.register('toast-discovery', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'toast'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.toast = el;
    var hint = document.createElement('div');
    hint.id = 'hint'; hint.className = 'panel';
    hint.innerHTML = 'WASD walk / row &middot; drag mouse: camera<br>' +
      'E board longboat / sluice &middot; B contracts &middot; T atlas &middot; M sound';
    ctx.hud.appendChild(hint);
  },
  show: function (ctx, text) {
    var el = ctx.refs.toast; if (!el) return;
    el.textContent = text; el.style.opacity = '1';
    clearTimeout(ctx.toastTimer);
    if (!ctx.shotMode) ctx.toastTimer =
      setTimeout(function () { el.style.opacity = '0'; }, 4200);
  }
});
