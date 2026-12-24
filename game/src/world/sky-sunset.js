// Gradient sky dome + mood system: sunset (default), storm (day 3:
// slate-teal, sun gone, fog closes in), night (deep blue, moon,
// stars). One world, three readable times of day — the screenshots
// prove the day cycle instead of repeating one sunset four times.
SR.register('sky-sunset', {
  build: function (ctx) {
    var geo = new THREE.SphereGeometry(320, 24, 14);
    geo.setAttribute('color', new THREE.Float32BufferAttribute(
      new Float32Array(geo.attributes.position.count * 3), 3));
    var sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true, side: THREE.BackSide, fog: false }));
    ctx.scene.add(sky); ctx.refs.skyDome = sky;
    var sun = SR.get('geometry-helpers').ball(9, 0xffe3a3, 175, 48, -235, 1);
    sun.material.fog = false; ctx.scene.add(sun); ctx.refs.sunBall = sun;
    var halo = SR.get('geometry-helpers').ball(17, 0xffb36b, 175, 48, -238, 0.7);
    halo.material.transparent = true; halo.material.opacity = 0.35;
    halo.material.fog = false; ctx.scene.add(halo); ctx.refs.sunHalo = halo;
    // stars, only lit at night
    var starPos = [], rng = SR.get('rng-seeded').make(77);
    for (var i = 0; i < 700; i++) {
      var a = rng() * Math.PI * 2, e = 0.18 + rng() * 1.25, r = 300;
      starPos.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r,
        Math.sin(a) * Math.cos(e) * r);
    }
    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position',
      new THREE.Float32BufferAttribute(starPos, 3));
    var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0xeaf2ff, size: 1.7, sizeAttenuation: false, fog: false,
      transparent: true, opacity: 0.95 }));
    stars.visible = false; ctx.scene.add(stars); ctx.refs.stars = stars;
    ctx.scene.fog = new THREE.Fog(0xb87355, 190, 430);
    var hemi = new THREE.HemisphereLight(0xffe0b8, 0x1d5a66, 0.62);
    ctx.scene.add(hemi); ctx.refs.hemi = hemi;
    var dir = new THREE.DirectionalLight(0xffc98a, 1.3);
    dir.position.set(70, 55, -60); dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.left = -80; dir.shadow.camera.right = 80;
    dir.shadow.camera.top = 80; dir.shadow.camera.bottom = -80;
    ctx.scene.add(dir); ctx.refs.sunLight = dir;
    this.setMood(ctx, 'sunset');
  },
  setMood: function (ctx, mood) {
    var M = {
      sunset: { top: 0x122e63, upper: 0x7c3a82, mid: 0xd64516, low: 0xff9a34,
        fog: 0xb87355, fogNear: 190, hemiSky: 0xffe0b8, hemiGnd: 0x1d5a66,
        hemiI: 0.62, dir: 0xffc98a, dirI: 1.3, sun: true, moon: false,
        stars: false, water: 0x035f85 },
      storm: { top: 0x16242f, upper: 0x2c4a5c, mid: 0x4d7d8c, low: 0x93bdb8,
        fog: 0x46626c, fogNear: 120, hemiSky: 0xc4dde0, hemiGnd: 0x1d3a44,
        hemiI: 0.66, dir: 0xd8ecec, dirI: 0.95, sun: false, moon: false,
        stars: false, water: 0x0a4a63 },
      night: { top: 0x040b20, upper: 0x0e2247, mid: 0x1a3560, low: 0x2e4a76,
        fog: 0x10203a, fogNear: 150, hemiSky: 0x8fb4e8, hemiGnd: 0x14283a,
        hemiI: 0.46, dir: 0xaac8ff, dirI: 0.62, sun: false, moon: true,
        stars: true, water: 0x07304d }
    }[mood] || null;
    if (!M || !ctx.refs.skyDome) return;
    ctx.state.mood = mood;
    var geo = ctx.refs.skyDome.geometry, pos = geo.attributes.position,
      col = geo.attributes.color;
    var top = new THREE.Color(M.top), upper = new THREE.Color(M.upper),
      mid = new THREE.Color(M.mid), low = new THREE.Color(M.low),
      c = new THREE.Color();
    for (var i = 0; i < pos.count; i++) {
      var t = SR.clamp(pos.getY(i) / 320, -0.2, 1);
      if (t < 0.03) c.copy(low).lerp(mid, SR.clamp((t + 0.2) / 0.23, 0, 1));
      else if (t < 0.16) c.copy(mid).lerp(upper, (t - 0.03) / 0.13);
      else c.copy(upper).lerp(top, SR.clamp((t - 0.16) / 0.34, 0, 1));
      col.setXYZ(i, c.r, c.g, c.b);
    }
    col.needsUpdate = true;
    ctx.scene.fog.color.setHex(M.fog); ctx.scene.fog.near = M.fogNear;
    ctx.refs.hemi.color.setHex(M.hemiSky);
    ctx.refs.hemi.groundColor.setHex(M.hemiGnd);
    ctx.refs.hemi.intensity = M.hemiI;
    ctx.refs.sunLight.color.setHex(M.dir);
    ctx.refs.sunLight.intensity = M.dirI;
    ctx.refs.sunBall.visible = M.sun || M.moon;
    ctx.refs.sunHalo.visible = M.sun;
    if (M.moon) {
      ctx.refs.sunBall.material.color.setHex(0xeaf2ff);
      ctx.refs.sunBall.material.emissive.setHex(0xbdd4f5);
      ctx.refs.sunBall.scale.setScalar(0.55);
      ctx.refs.sunBall.position.set(150, 150, -235);
    }
    ctx.refs.stars.visible = M.stars;
    if (ctx.refs.water) ctx.refs.water.material.color.setHex(M.water);
    // lighthouse beams burn brighter after dark
    (ctx.refs.beams || []).forEach(function (b) {
      b.material.opacity = mood === 'night' ? 0.34 : 0.13;
    });
  }
});
