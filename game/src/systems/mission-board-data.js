// Contracts from the 24-contract ledger: accept sets task, cargo,
// pay and deadline, and applies the destination district modifiers.
SR.register('mission-board-data', {
  contracts: function (state) {
    return SR.get('contract-ledger-24').all().map(function (ct) {
      return { contract: ct, village: ct.village,
        done: state.delivered.indexOf(ct.village.id) >= 0,
        note: ct.note };
    });
  },
  accept: function (ctx, contract) {
    var ct = contract.village ? contract : null;
    var village = ct ? ct.village : contract;
    ctx.state.task = village;
    ctx.state.cargo = ct ? ct.cargo : village.cargo;
    ctx.state.cargoType = ct ? ct.cargoType : village.need;
    ctx.state.contractPay = ct ? ct.pay : village.pay;
    ctx.state.contractId = ct ? ct.id : null;
    SR.get('district-registry').applyTo(ctx.state,
      SR.get('district-registry').ofVillage(village));
    SR.get('state-machine').setPhase(ctx, 'explore');
    ctx.toast('Carry ' + ctx.state.cargoType + ' to ' + village.name +
      ' — ' + SR.get('district-registry').ofVillage(village).name);
    SR.get('lantern-route-ribbon').drawRoute(ctx, ctx.routePoints(village));
    if (ctx.refreshHud) ctx.refreshHud();
  }
});
