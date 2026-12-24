// Debrief grade /100 from deliveries, discoveries, hull and daylight kept.
SR.register('grade-scoring', {
  grade: function (state) { var s = state.delivered.length * 13 + state.found * 1.2 + state.hull * 0.18 + state.daylight * 0.22; s = Math.round(SR.clamp(s, 4, 100)); return { score: s, band: s >= 85 ? 'GOLD' : s >= 65 ? 'SILVER' : s >= 45 ? 'BRONZE' : 'SALT' }; }
});
