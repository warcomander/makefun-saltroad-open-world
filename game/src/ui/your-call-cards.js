// YOUR CALL: the sluice crisis, three pictured options, honest costs.
SR.register('your-call-cards', {
  build: function (ctx) {
    var wrap = document.createElement('div');
    wrap.id = 'call-wrap';
    wrap.innerHTML = '<div class="call-title">YOUR CALL — THE SLUICE</div>' +
      '<div class="cards"></div>';
    ctx.hud.appendChild(wrap); ctx.refs.callWrap = wrap;
    var cards = wrap.querySelector('.cards');
    var art = { drain: '#7fd4c1', wait: '#ffd9a8', sail: '#ff9a5c' };
    SR.get('forecast-honesty').options(ctx.state).forEach(function (opt, i) {
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<canvas width="360" height="150"></canvas>' +
        '<div class="name">' + (i + 1) + ' · ' + opt.title + '</div>' +
        '<div class="meta">' + opt.gain + '</div>' +
        '<div class="weak">' + opt.cost + '</div>';
      var c = card.querySelector('canvas').getContext('2d');
      c.fillStyle = art[opt.id]; c.fillRect(0, 0, 360, 150);
      c.fillStyle = '#175d73'; c.fillRect(0, 96, 360, 54);
      c.fillStyle = '#d9c49a'; c.fillRect(0, 84, 360, 16);
      if (opt.id === 'drain') {
        c.fillStyle = '#5d4028'; c.fillRect(150, 8, 14, 92); c.fillRect(196, 8, 14, 92);
        c.fillStyle = '#8a5f36'; c.fillRect(150, 22, 60, 34);
        c.fillStyle = '#eaf6f4'; c.fillRect(158, 100, 44, 40);
      } else if (opt.id === 'wait') {
        c.fillStyle = '#ffe3a3'; c.beginPath(); c.arc(180, 52, 30, 0, 7); c.fill();
        c.strokeStyle = '#b34a32'; c.lineWidth = 6;
        c.beginPath(); c.arc(180, 52, 40, 0, 7); c.stroke();
      } else {
        c.fillStyle = '#7a4a2a'; c.fillRect(100, 92, 170, 22);
        c.fillStyle = '#a87e34'; c.beginPath();
        c.ellipse(185, 88, 62, 34, 0, Math.PI, 0); c.fill();
        c.fillStyle = '#ffb03a'; c.beginPath(); c.arc(282, 72, 10, 0, 7); c.fill();
        c.strokeStyle = '#eaf6f4'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(20, 122); c.quadraticCurveTo(90, 104, 160, 122);
        c.quadraticCurveTo(240, 140, 340, 118); c.stroke();
      }
      card.addEventListener('click', function () { ctx.chooseCall(opt.id); });
      cards.appendChild(card);
    });
  },
  open: function (ctx) {
    ctx.refs.callWrap.classList.add('open');
    SR.get('state-machine').setPhase(ctx, 'call');
  },
  close: function (ctx) { ctx.refs.callWrap.classList.remove('open'); }
});
