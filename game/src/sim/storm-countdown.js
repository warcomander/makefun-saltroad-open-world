// The day-3 storm that closes every route; the pressure behind the task.
SR.register('storm-countdown', {
  daysLeft: function (day, hour) { return Math.max(0, 3 - day + (24 - hour) / 24); }, label: function (day) { return 'STORM IN ' + (3 - day) + ' DAYS'; }
});
