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
      return '<div class="row"><span>' + label + '</span><span>' + Math.round(val) + '</span></div>' +
        '<div class="bar"><div class="fill" style="width:' + SR.clamp(val, 0, 100) +
        '%;background:' + color + '"></div></div>';
    }
    el.innerHTML = row('LANTERN OIL', st.oil, '#ffc24d') +
      row('SKIFF HULL', st.hull, '#7fd4c1') +
      row('DAYLIGHT', st.daylight, '#ff9a5c') +
      '<div class="row"><span>SALVAGE</span><span>' + st.salvage + '</span></div>' +
      '<div class="row"><span>TIDE CHARTS</span><span>' + st.charts + '</span></div>' +
      '<div class="row"><span>LANDMARKS</span><span>' + st.found + '/36</span></div>';
  }
});
