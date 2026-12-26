// 36 named villagers, six per banyan-lantern village. Each one waits on
// a specific cargo and pays a personal bonus on delivery, so the
// contract board and the debrief can name who the road was for.
SR.register('villager-roster-36', (function () {
  var NAMES = [
    ['Maren', 'Tomas', 'Ilsa', 'Petter', 'Sanna', 'Odo'],
    ['Brin', 'Halla', 'Casper', 'Nia', 'Rurik', 'Tove'],
    ['Alma', 'Joren', 'Milla', 'Sven', 'Runa', 'Emil'],
    ['Wren', 'Bram', 'Odile', 'Kaj', 'Lieve', 'Anton'],
    ['Sela', 'Morten', 'Asta', 'Ivar', 'Noor', 'Felix'],
    ['Ember', 'Yara', 'Sten', 'Lina', 'Oskar', 'Mira']
  ];
  var ROLES = ['lamp-tender', 'net-mender', 'midwife', 'ferryman',
               'salt-raker', 'bell-ringer'];
  function build() {
    var d = SR.get('world-data');
    var cargoes = SR.get('contract-ledger-24').CARGOES;
    var out = [];
    d.VILLAGES.forEach(function (v, vi) {
      NAMES[vi].forEach(function (name, ni) {
        var cg = cargoes[(vi + ni) % cargoes.length];
        out.push({
          id: 'vil-' + (vi * 6 + ni + 1), name: name,
          role: ROLES[(ni + vi) % ROLES.length],
          village: v, waitsFor: cg.name,
          bonus: 6 + ((vi * 7 + ni * 3) % 14),
          line: name + ' the ' + ROLES[(ni + vi) % ROLES.length] +
            ' waits for ' + cg.name + ' in ' + v.name
        });
      });
    });
    return out;
  }
  var ROSTER = null;
  function all() { if (!ROSTER) ROSTER = build(); return ROSTER; }
  function waiting(state, villageId) {
    return all().filter(function (p) {
      return (!villageId || p.village.id === villageId) &&
        state.delivered.indexOf(p.village.id) < 0;
    });
  }
  function bonusFor(villageId, cargoType) {
    return all().filter(function (p) {
      return p.village.id === villageId && p.waitsFor === cargoType;
    }).reduce(function (s, p) { return s + p.bonus; }, 0);
  }
  return { all: all, waiting: waiting, bonusFor: bonusFor, count: 36 };
})());
