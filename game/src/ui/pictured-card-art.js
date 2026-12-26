// Mini-scene painting for pictured cards: sky, island, lighthouse,
// dotted route. Menus are pictures you click, never text alone.
SR.register('pictured-card-art', {
  paintVillage: function (canvas, village) {
    var c = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    var grad = c.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, village.sky); grad.addColorStop(0.65, '#ffd9a8');
    grad.addColorStop(1, '#067a5e');
    c.fillStyle = grad; c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffe3a3'; c.beginPath(); c.arc(W * 0.8, H * 0.24, 13, 0, 7); c.fill();
    c.fillStyle = '#045c4c'; c.fillRect(0, H * 0.72, W, H * 0.28);
    c.fillStyle = '#5d9c52'; c.beginPath();
    c.ellipse(W * 0.5, H * 0.78, W * 0.42, H * 0.2, 0, 0, 7); c.fill();
    // banyan lantern tree
    var lx = W * 0.5, ly = H * 0.74;
    c.fillStyle = '#5d4028'; c.fillRect(lx - 5, ly - 52, 10, 52);
    c.fillStyle = '#0d6e2e'; c.beginPath();
    c.ellipse(lx, ly - 62, 34, 17, 0, 0, 7); c.fill();
    c.fillStyle = '#1e9e3a'; c.beginPath();
    c.ellipse(lx - 16, ly - 52, 20, 11, 0, 0, 7); c.fill();
    c.fillStyle = '#ffd97a';
    [[-26, -48], [0, -44], [26, -48], [-12, -40], [14, -40]].forEach(function (p) {
      c.beginPath(); c.arc(lx + p[0], ly + p[1], 4, 0, 7); c.fill();
    });
    c.beginPath(); c.arc(lx, ly - 72, 7, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,217,122,0.35)';
    c.beginPath(); c.moveTo(lx, ly - 72); c.lineTo(W * 0.98, ly - 92);
    c.lineTo(W * 0.98, ly - 52); c.closePath(); c.fill();
    // houses
    [[0.24, 0.74], [0.7, 0.76], [0.34, 0.8]].forEach(function (h) {
      c.fillStyle = '#f2e2c4'; c.fillRect(W * h[0], H * h[1], 20, 14);
      c.fillStyle = '#a87e34'; c.beginPath();
      c.moveTo(W * h[0] - 3, H * h[1]); c.lineTo(W * h[0] + 10, H * h[1] - 11);
      c.lineTo(W * h[0] + 23, H * h[1]); c.closePath(); c.fill();
      c.fillStyle = '#ffd97a'; c.fillRect(W * h[0] + 6, H * h[1] + 5, 5, 5);
    });
    // dotted lantern route in
    c.strokeStyle = '#ffc24d'; c.lineWidth = 3; c.setLineDash([2, 7]);
    c.beginPath(); c.moveTo(4, H * 0.94);
    c.quadraticCurveTo(W * 0.3, H * 0.7, lx - 12, ly - 4); c.stroke();
    c.setLineDash([]);
  },
  paintUpgrade: function (canvas, option) {
    var c = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    var grad = c.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#ff9a5c'); grad.addColorStop(1, '#175d73');
    c.fillStyle = grad; c.fillRect(0, 0, W, H);
    c.fillStyle = '#7a4a2a'; c.fillRect(W * 0.18, H * 0.72, W * 0.64, H * 0.14);
    c.strokeStyle = '#4a3524'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(W * 0.5, H * 0.74); c.lineTo(W * 0.5, H * 0.12); c.stroke();
    c.fillStyle = option.id === 'bright-lantern' ? '#ffd97a' : '#f5ead2';
    c.beginPath(); c.moveTo(W * 0.5, H * 0.14); c.lineTo(W * 0.5, H * 0.7);
    c.lineTo(W * 0.86, H * 0.7); c.closePath(); c.fill();
    if (option.id === 'big-sail') {
      c.fillStyle = '#d93a22'; c.beginPath();
      c.moveTo(W * 0.5, H * 0.3); c.lineTo(W * 0.5, H * 0.46);
      c.lineTo(W * 0.74, H * 0.46); c.closePath(); c.fill();
    }
    if (option.id === 'bright-lantern') {
      c.fillStyle = '#fff3c4'; c.beginPath();
      c.arc(W * 0.5, H * 0.2, 16, 0, 7); c.fill();
    }
    if (option.id === 'salt-boots') {
      c.fillStyle = '#4a3524';
      c.fillRect(W * 0.34, H * 0.42, 16, 30); c.fillRect(W * 0.34, H * 0.66, 30, 10);
      c.fillRect(W * 0.58, H * 0.42, 16, 30); c.fillRect(W * 0.58, H * 0.66, 30, 10);
    }
    if (option.id === 'deep-hull') {
      c.fillStyle = '#5d3a20'; c.fillRect(W * 0.2, H * 0.84, W * 0.6, H * 0.1);
    }
  }
});
