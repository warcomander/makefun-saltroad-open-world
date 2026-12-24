// Heavy cargo pays more and moves slower, on foot and under sail.
SR.register('cargo-weight-drag', {
  speedFactor: function (cargo) { return SR.clamp(1 - cargo * 0.045, 0.45, 1); }, payBonus: function (cargo) { return cargo * 9; }
});
