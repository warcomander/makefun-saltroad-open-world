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
    if (st.phase === 'debrief') {
      el.innerHTML = '<div class="kicker">DELIVERED &middot; DAY ' + st.day + '/3</div>' +
        '<div class="task">' + (task ? task.name + ' is lit' : 'Village lit') + '</div>' +
        '<div class="sub">' + st.delivered.length + '/6 villages lit &middot; salvage ' +
        st.salvage + ' &middot; landmarks ' + st.found + '/36</div>';
      return;
    }
    el.innerHTML = '<div class="kicker">TASK &middot; DAY ' + st.day + '/3</div>' +
      '<div class="task">' + (task
        ? 'Carry ' + task.need + ' to ' + task.name
        : 'Choose a contract (B)') + '</div>' +
      '<div class="sub">' + (task
        ? 'Cargo ' + st.cargo + ' &middot; pay ' + task.pay + ' &middot; ' +
          st.delivered.length + '/6 lit'
        : '6 banyan-lantern villages wait before the storm') + '</div>';
  }
});
