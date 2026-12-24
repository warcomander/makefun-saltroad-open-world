// Animated tide water: one translucent plane whose level the tide sets.
SR.register('water-surface', {
  build: function (ctx) {
    var geo = new THREE.PlaneGeometry(340, 340, 42, 42);
    geo.rotateX(-Math.PI / 2);
    var water = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({
      color: 0x0a5a74, transparent: true, opacity: 0.86,
      shininess: 60, specular: 0x8a5a3a }));
    water.position.y = 0.32;
    ctx.scene.add(water); ctx.refs.water = water;
    ctx.refs.waterBase = geo.attributes.position.array.slice();
  },
  update: function (ctx, t) {
    var w = ctx.refs.water; if (!w) return;
    var pos = w.geometry.attributes.position, base = ctx.refs.waterBase;
    for (var i = 0; i < pos.count; i++) {
      var x = base[i * 3], z = base[i * 3 + 2];
      pos.setY(i, Math.sin(x * 0.16 + t * 1.4) * 0.09 + Math.cos(z * 0.13 + t) * 0.09);
    }
    pos.needsUpdate = true;
    w.position.y = 0.18 + SR.get('tide-clock').level(ctx.state.tide) * 0.5;
  }
});
