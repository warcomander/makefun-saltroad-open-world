// What draining costs: time, oil, and the way back.
SR.register('causeway-drain-cost', {
  cost: function (crossing) { return { minutes: Math.round(18 + crossing.depth * 20), oil: Math.round(2 + crossing.depth * 4), homeFlooded: true }; }
});
