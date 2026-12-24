// Refit cards inside the debrief: pictured, priced, weakness written.
SR.register('refit-cards', {
  render: function (ctx, wrap) {
    wrap.innerHTML = '';
    SR.get('refit-choices').offer(ctx.state).forEach(function (opt) {
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<canvas width="300" height="150"></canvas>' +
        '<div class="name">' + opt.name + ' · ' + opt.price + '</div>' +
        '<div class="meta">' + opt.gain + '</div>' +
        '<div class="weak">Weakness: ' + opt.weakness + '</div>';
      SR.get('pictured-card-art').paintUpgrade(card.querySelector('canvas'), opt);
      card.addEventListener('click', function () {
        if (SR.get('refit-choices').buy(ctx, opt)) {
          SR.get('hud-gauges').refresh(ctx);
          SR.get('refit-cards').render(ctx, wrap);
        }
      });
      wrap.appendChild(card);
    });
  }
});
