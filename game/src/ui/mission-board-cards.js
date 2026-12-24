// Mission board: six pictured contract cards, click the picture.
SR.register('mission-board-cards', {
  build: function (ctx) {
    var ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'board-overlay';
    ov.innerHTML = '<div class="sheet" id="board-sheet">' +
      '<div class="kicker">MISSION BOARD &middot; CLICK A PICTURE</div>' +
      '<h2>Light 6 villages before the day-3 storm</h2>' +
      '<div class="cards"></div></div>';
    document.body.appendChild(ov); ctx.refs.boardOverlay = ov;
    this.refresh(ctx);
  },
  refresh: function (ctx) {
    var wrap = ctx.refs.boardOverlay.querySelector('.cards');
    wrap.innerHTML = '';
    SR.get('mission-board-data').contracts(ctx.state).forEach(function (ct) {
      var card = document.createElement('div');
      card.className = 'card' + (ct.done ? ' done' : '');
      card.innerHTML = '<canvas width="360" height="192"></canvas>' +
        '<div class="name">' + ct.village.name + (ct.done ? ' — LIT' : '') + '</div>' +
        '<div class="meta">Carry ' + ct.village.need + ' &middot; cargo ' +
        ct.village.cargo + ' &middot; pay ' + ct.village.pay + ' salvage</div>' +
        '<div class="weak">' + ct.note + '</div>';
      SR.get('pictured-card-art').paintVillage(card.querySelector('canvas'), ct.village);
      card.addEventListener('click', function () {
        if (ct.done) return;
        SR.get('mission-board-data').accept(ctx, ct.village);
        ctx.refs.boardOverlay.classList.remove('open');
        SR.get('hud-task-chip').refresh(ctx);
        SR.get('water-audio').start(ctx);
      });
      wrap.appendChild(card);
    });
  },
  toggle: function (ctx) {
    this.refresh(ctx);
    ctx.refs.boardOverlay.classList.toggle('open');
  },
  open: function (ctx) { this.refresh(ctx); ctx.refs.boardOverlay.classList.add('open'); }
});
