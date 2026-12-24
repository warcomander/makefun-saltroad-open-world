// Six named tides; the clock decides which causeways are walkable.
SR.register('tide-clock', {
  TIDES: ['low water', 'first flood', 'half flood', 'high water', 'first ebb', 'half ebb'], level: function (tide) { return [0.1, 0.45, 0.75, 1.0, 0.7, 0.4][tide % 6]; }, walkable: function (crossing, tide) { return crossing.depth + this.level(tide) < 1.05; }
});
