// Mission board: all 24 pictured contracts (6 villages x 4 cargoes),
// click a picture to accept. Compact cards keep the world visible.
SR.register('mission-board-cards', {
  build: function (ctx) {
    var ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'board-overlay';
    ov.innerHTML = '<div class="sheet" id="board-sheet">' +
      '<div class="kicker">MISSION BOARD &middot; 24 CONTRACTS &middot; CLICK A PICTURE</div>' +
      '<h2>Light 6 villages before the day-3 storm</h2>' +
      '<div class="cards"></div></div>';
    document.body.appendChild(ov); ctx.refs.boardOverlay = ov;
    this.refresh(ctx);
  },
  refresh: function (ctx) {
    var wrap = ctx.refs.boardOverlay.querySelector('.cards');
    wrap.innerHTML = '';
    SR.get('mission-board-data').contracts(ctx.state).forEach(function (ct) {
      var c = ct.contract;
      var card = document.createElement('div');
      card.className = 'card' + (ct.done ? ' done' : '');
      card.innerHTML = '<canvas width="300" height="110"></canvas>' +
        '<div class="name">' + c.village.name + (ct.done ? ' — LIT' : '') + '</div>' +
        '<div class="meta">' + c.cargoType + ' &middot; cargo ' + c.cargo +
        ' &middot; pay ' + c.pay + ' &middot; day ' + c.deadlineDay + '</div>' +
        '<div class="weak">' + c.district + ' &middot; risk ' + c.risk + '%</div>';
      SR.get('pictured-card-art').paintVillage(card.querySelector('canvas'), c.village);
      card.addEventListener('click', function () {
        if (ct.done) return;
        SR.get('mission-board-data').accept(ctx, c);
        ctx.refs.boardOverlay.classList.remove('open');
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
