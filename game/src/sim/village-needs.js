// Six lighthouse villages, each waiting on oil or medicine before the storm.
SR.register('village-needs', {
  waiting: function (state) { return SR.get('world-data').VILLAGES.filter(function (v) { return state.delivered.indexOf(v.id) < 0; }); }, urgent: function (state) { return this.waiting(state).sort(function (a, b) { return b.pay - a.pay; })[0]; }
});
