// Refit 1-of-3 after each delivery, drawn from the tradeoff table.
SR.register('refit-choices', {
  offer: function (state) {
    var all = SR.get('upgrade-tradeoffs').OPTIONS
      .filter(function (o) { return state.upgrades.indexOf(o.id) < 0; });
    return all.slice(0, 3);
  },
  buy: function (ctx, option) {
    if (!SR.get('salvage-economy').canAfford(ctx.state, option.price)) {
      ctx.toast('Not enough salvage yet — deliver first'); return false;
    }
    ctx.state.salvage -= option.price;
    SR.get('upgrade-tradeoffs').apply(ctx.state, option.id);
    ctx.toast(option.name + ' fitted. Weakness: ' + option.weakness);
    return true;
  }
});
