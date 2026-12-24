// Gradient sunset sky dome (deep blue -> purple -> orange -> peach
// at the horizon, so no frame is a flat peach wash), sun disc and
// warm fog: the mood layer.
SR.register('sky-sunset', {
  build: function (ctx) {
    var geo = new THREE.SphereGeometry(320, 24, 14);
    var cols = [], pos = geo.attributes.position;
    var top = new THREE.Color(0x1d3560), upper = new THREE.Color(0x6b4a7e),
        mid = new THREE.Color(0xc2522a), low = new THREE.Color(0xf2a65a),
        c = new THREE.Color();
    for (var i = 0; i < pos.count; i++) {
      var t = SR.clamp(pos.getY(i) / 320, -0.2, 1);
      if (t < 0.03) c.copy(low).lerp(mid, SR.clamp((t + 0.2) / 0.23, 0, 1));
      else if (t < 0.16) c.copy(mid).lerp(upper, (t - 0.03) / 0.13);
      else c.copy(upper).lerp(top, SR.clamp((t - 0.16) / 0.34, 0, 1));
      cols.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    var sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true, side: THREE.BackSide, fog: false }));
    ctx.scene.add(sky);
    var sun = SR.get('geometry-helpers').ball(9, 0xffe3a3, 175, 48, -235, 1);
    sun.material.fog = false; ctx.scene.add(sun);
    var halo = SR.get('geometry-helpers').ball(17, 0xffb36b, 175, 48, -238, 0.7);
    halo.material.transparent = true; halo.material.opacity = 0.35;
    halo.material.fog = false; ctx.scene.add(halo);
    ctx.scene.fog = new THREE.Fog(0xb87355, 190, 430);
    var hemi = new THREE.HemisphereLight(0xffd9b0, 0x2c5a66, 0.55);
    ctx.scene.add(hemi);
    var dir = new THREE.DirectionalLight(0xffc98a, 1.15);
    dir.position.set(70, 55, -60); dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.left = -80; dir.shadow.camera.right = 80;
    dir.shadow.camera.top = 80; dir.shadow.camera.bottom = -80;
    ctx.scene.add(dir);
  }
});
