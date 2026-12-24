// M mutes everything, instantly.
SR.register('mute-toggle', {
  toggle: function (ctx) {
    ctx.muted = !ctx.muted;
    if (ctx.audio) ctx.audio.suspend && (ctx.muted ? ctx.audio.suspend() : ctx.audio.resume());
    ctx.toast(ctx.muted ? 'Sound off (M)' : 'Sound on (M)');
  }
});
