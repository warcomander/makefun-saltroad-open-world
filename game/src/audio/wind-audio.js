// Wind level follows sail speed; a gain knob the trim system owns.
SR.register('wind-audio', {
  level: function (state) { return state.mode === 'sail' ? 0.16 : 0.05; }
});
