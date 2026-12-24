// Six lighthouse villages + the 36 named villagers waiting in them.
SR.register('village-needs', {
  waiting: function (state) { return SR.get('world-data').VILLAGES.filter(function (v) { return state.delivered.indexOf(v.id) < 0; }); },
  urgent: function (state) { return this.waiting(state).sort(function (a, b) { return b.pay - a.pay; })[0]; },
  waitingVillagers: function (state, villageId) {
    return SR.get('villager-roster-36').waiting(state, villageId);
  }
});
