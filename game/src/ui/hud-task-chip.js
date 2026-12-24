// Task chip, top-left: contract cargo, destination district, deadline.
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
    var district = task
      ? SR.get('district-registry').ofVillage(task).name : '';
    el.innerHTML = '<div class="kicker">DAY ' + st.day +
      '/3 &middot; ' + SR.get('tide-clock').TIDES[st.tide].toUpperCase() +
      '</div>' +
      '<div class="task">' + (task
        ? 'Carry ' + (st.cargoType || task.need) + ' to ' + task.name
        : 'Choose a contract (B)') + '</div>' +
      '<div class="sub">' + (task
        ? district + ' &middot; cargo ' + st.cargo + ' &middot; pay ' +
          (st.contractPay || task.pay) + ' salvage &middot; ' +
          st.delivered.length + '/6 villages lit'
        : '24 contracts, 36 villagers, 3 days to the storm') + '</div>';
  }
});
