// Left-edge stat panel under the task chip: full readable labels
// (LANTERN OIL / SKIFF HULL / DAYLIGHT / SALVAGE / LANDMARKS) with
// bars and big numbers, the way the middle-pack task panels read.
// Slim column at the frame edge; centre and subject stay clean.
SR.register('hud-gauges', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'gauges'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.gauges = el; this.refresh(ctx);
  },
  refresh: function (ctx) {
    var st = ctx.state, el = ctx.refs.gauges; if (!el) return;
    function g(label, val, color) {
      return '<div class="grow"><span class="glabel">' + label +
        '</span><span class="gnum">' + Math.round(val) + '</span></div>' +
        '<div class="bar"><span class="fill" style="display:block;width:' +
        SR.clamp(val, 0, 100) + '%;background:' + color + '"></span></div>';
    }
    el.innerHTML = g('LANTERN OIL', st.oil, '#ffc24d') +
      g('SKIFF HULL', st.hull, '#7fd4c1') +
      g('DAYLIGHT', st.daylight, '#ff9a5c') +
      '<div class="grow"><span class="glabel">SALVAGE</span>' +
      '<span class="gnum">' + st.salvage + '</span></div>' +
      '<div class="grow"><span class="glabel">LANDMARKS</span>' +
      '<span class="gnum">' + st.found + '/36</span></div>' +
      '<div class="grow"><span class="glabel">TIDE ' +
      (st.tide + 1) + '/6</span><span class="gnum gsmall">' +
      SR.get('tide-clock').TIDES[st.tide].toUpperCase() + '</span></div>' +
      '<div class="grow"><span class="glabel">WIND</span>' +
      '<span class="gnum gsmall">' +
      SR.get('wind-rose').WINDS[st.wind % 4].toUpperCase() +
      '</span></div>' +
      '<div class="grow"><span class="glabel">CROSSINGS</span>' +
      '<span class="gnum gsmall">12 &middot; 9 SLUICES</span></div>';
  }
});
