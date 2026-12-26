// The contract ledger: 24 pictured contracts = 6 banyan-lantern villages
// x 4 cargoes (lamp oil, medicine, salt cakes, storm rope). Each one
// has its own cargo weight, pay, deadline day and route risk, priced
// from the village distance and the district hazard. The mission
// board renders all 24; accepting one sets cargo + pay + deadline.
SR.register('contract-ledger-24', (function () {
  var CARGOES = [
    { id: 'oil',      name: 'lamp oil',   weight: 1.0, payRate: 15, note: 'keeps the light lit' },
    { id: 'medicine', name: 'medicine',   weight: 0.8, payRate: 17, note: 'fever in the village' },
    { id: 'salt',     name: 'salt cakes', weight: 1.4, payRate: 11, note: 'heavy, grounds shallow' },
    { id: 'rope',     name: 'storm rope', weight: 0.6, payRate: 13, note: 'lash the roofs before day 3' }
  ];
  function build() {
    var d = SR.get('world-data');
    var districts = SR.get('district-registry');
    var out = [];
    d.VILLAGES.forEach(function (v, vi) {
      var isl = d.island(v.island);
      var dist = SR.dist2d(-42, 26, isl.x, isl.z);
      CARGOES.forEach(function (cg, ci) {
        var cargo = Math.max(2, Math.round(v.cargo * cg.weight));
        var primary = v.need === cg.name;
        out.push({
          id: 'ct-' + v.id + '-' + cg.id,
          village: v, cargoType: cg.name, cargoId: cg.id,
          cargo: cargo,
          pay: Math.round(cargo * cg.payRate * (primary ? 1.25 : 1)
                 + dist * 0.55),
          deadlineDay: 1 + ((vi + ci) % 3),
          risk: Math.min(64, Math.round(6 + dist * 0.5 + cargo * 1.6)),
          district: districts.ofVillage(v).name,
          primary: primary,
          note: cg.note + (primary ? ' · village is waiting on this' : '')
        });
      });
    });
    return out;
  }
  var LEDGER = null;
  function all() { if (!LEDGER) LEDGER = build(); return LEDGER; }
  function forVillage(villageId) {
    return all().filter(function (c) { return c.village.id === villageId; });
  }
  function best(state) {
    return all().filter(function (c) {
      return state.delivered.indexOf(c.village.id) < 0;
    }).sort(function (a, b) { return b.pay / (1 + a.risk / 40)
      - a.pay / (1 + b.risk / 40); })[0];
  }
  return { CARGOES: CARGOES, all: all, forVillage: forVillage,
           best: best, count: 24 };
})());
