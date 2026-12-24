// Circular economy: explore -> carry -> deliver -> salvage + tide chart -> refit.
SR.register('salvage-economy', {
  deliver: function (state, village) { var gain = village.pay + SR.get('cargo-weight-drag').payBonus(state.cargo); state.salvage += gain; state.charts += 1; return gain; }, canAfford: function (state, price) { return state.salvage >= price; }
});
