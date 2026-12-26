// Edge gauges: lantern oil, hull, daylight, salvage. Small, left edge.
SR.register('hud-gauges', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'gauges'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.gauges = el; this.refresh(ctx);
  },
  refresh: function (ctx) {
    var st = ctx.state, el = ctx.refs.gauges; if (!el) return;
    function row(label, val, color) {
      return '<div class="row"><span>' + label + '</span>' +
        '<span class="bar"><span class="fill" style="display:block;height:100%;width:' +
        SR.clamp(val, 0, 100) + '%;background:' + color + '"></span></span>' +
        '<b>' + Math.round(val) + '</b></div>';
    }
    el.innerHTML = row('LANTERN OIL', st.oil, '#ffc24d') +
      row('BOAT HULL', st.hull, '#7fd4c1') +
      row('DAYLIGHT', st.daylight, '#ff9a5c') +
      '<div class="row" style="font-size:11px;letter-spacing:0.4px;white-space:nowrap"><span>SALVAGE <b>' + st.salvage + '</b></span>' +
      '<span>LANDMARKS <b>' + st.found + '/36</b></span></div>' +
      '<div class="row" style="font-size:11px;letter-spacing:0.4px;white-space:nowrap"><span>' +
        SR.get('tide-clock').TIDES[st.tide].toUpperCase() + ' &middot; ' +
        SR.get('wind-rose').WINDS[st.wind].toUpperCase() + '</span></div>';
  }
});
