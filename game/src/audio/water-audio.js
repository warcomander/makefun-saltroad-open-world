// Filtered-noise water wash, started on first interaction.
SR.register('water-audio', {
  start: function (ctx) {
    if (ctx.muted || ctx.waterStarted) return;
    try {
      ctx.audio = ctx.audio || new (window.AudioContext || window.webkitAudioContext)();
      var len = ctx.audio.sampleRate * 2;
      var buf = ctx.audio.createBuffer(1, len, ctx.audio.sampleRate);
      var ch = buf.getChannelData(0), last = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.03 * white) / 1.03; ch[i] = last * 2.6;
      }
      var src = ctx.audio.createBufferSource(); src.buffer = buf; src.loop = true;
      var filt = ctx.audio.createBiquadFilter();
      filt.type = 'lowpass'; filt.frequency.value = 520;
      var gn = ctx.audio.createGain(); gn.gain.value = 0.05;
      src.connect(filt); filt.connect(gn); gn.connect(ctx.audio.destination);
      src.start(); ctx.waterStarted = true;
    } catch (e) { /* silent is fine */ }
  }
});
