// Task chip, top-left: what to carry, where, before when.
SR.register('hud-task-chip', {
  build: function (ctx) {
    var el = document.createElement('div');
    el.id = 'taskchip'; el.className = 'panel';
    ctx.hud.appendChild(el); ctx.refs.taskChip = el;
    this.refresh(ctx);
  },
  refresh: function (ctx) {
    var st = ctx.state, el = ctx.refs.taskChip; if (!el) return;
    var task = st.task;
    el.innerHTML = '<div class="kicker">TASK &middot; DAY ' + st.day + '/3 &middot; ' +
      SR.get('tide-clock').TIDES[st.tide].toUpperCase() + '</div>' +
      '<div class="task">' + (task
        ? 'Carry ' + task.need + ' to ' + task.name
        : 'Choose a contract (B)') + '</div>' +
      '<div class="sub">' + (task
        ? 'Cargo ' + st.cargo + ' &middot; pay ' + task.pay + ' salvage &middot; ' +
          st.delivered.length + '/6 villages lit'
        : '6 lighthouse villages wait before the storm') + '</div>';
  }
});
