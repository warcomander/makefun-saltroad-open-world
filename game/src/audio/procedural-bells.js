// Procedural WebAudio bells: sluice, delivery, discovery. No files.
SR.register('procedural-bells', {
  play: function (ctx, freq) {
    if (ctx.muted) return;
    try {
      ctx.audio = ctx.audio || new (window.AudioContext || window.webkitAudioContext)();
      var t = ctx.audio.currentTime;
      [freq, freq * 1.5, freq * 2].forEach(function (f, i) {
        var o = ctx.audio.createOscillator(), gn = ctx.audio.createGain();
        o.type = 'sine'; o.frequency.value = f;
        gn.gain.setValueAtTime(0.14 / (i + 1), t);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        o.connect(gn); gn.connect(ctx.audio.destination);
        o.start(t); o.stop(t + 0.95);
      });
    } catch (e) { /* audio is decoration, never a blocker */ }
  }
});
