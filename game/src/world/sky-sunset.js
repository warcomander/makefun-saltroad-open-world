// Gradient sky dome + mood system: four readable times of day in one
// world — sunset (orange/purple), day (azure/gold), storm (slate-
// teal, sun gone, fog closes in), dusk (indigo/magenta, moon +
// stars, lanterns carry the light but the world stays bright and
// readable, never an empty black frame). The four screenshots prove
// the day cycle instead of repeating one sky four times.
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
    // stars, only lit at dusk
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
    var hemi = new THREE.HemisphereLight(0xffe2b8, 0x2c6a66, 0.82);
    ctx.scene.add(hemi); ctx.refs.hemi = hemi;
    var dir = new THREE.DirectionalLight(0xffd9a0, 1.35);
    dir.position.set(70, 55, -60); dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.left = -80; dir.shadow.camera.right = 80;
    dir.shadow.camera.top = 80; dir.shadow.camera.bottom = -80;
    ctx.scene.add(dir); ctx.refs.sunLight = dir;
    this.setMood(ctx, 'sunset');
  },
  setMood: function (ctx, mood) {
    var M = {
      sunset: { top: 0x0b3d66, upper: 0x7a2a6e, mid: 0xb83a5e, low: 0xf07d1e,
        fog: 0x7a5a4a, fogNear: 270, hemiSky: 0xffe0a8, hemiGnd: 0x14503c,
        hemiI: 0.6, dir: 0xffd98a, dirI: 1.22, sun: [175, 48, -235, 1],
        sunCol: 0xffd97a, halo: 0.3, stars: false, water: 0x03473a,
        cloud: 0xe88a5c, exposure: 0.97, beam: 0.34 },
      day: { top: 0x0a4a8c, upper: 0x1282b8, mid: 0x1ea8c4, low: 0xf2c94d,
        fog: 0x3d7a6e, fogNear: 290, hemiSky: 0xd8f0ff, hemiGnd: 0x2c6a52,
        hemiI: 0.5, dir: 0xfff2d8, dirI: 1.38, sun: [120, 155, -220, 0.8],
        sunCol: 0xfff3c4, halo: 0.2, stars: false, water: 0x03473a,
        cloud: 0xeaf6ff, exposure: 0.92, beam: 0.3 },
      storm: { top: 0x101e2c, upper: 0x1d3d52, mid: 0x2c6478, low: 0x4d9a96,
        fog: 0x2c4a56, fogNear: 185, hemiSky: 0xa8ccd0, hemiGnd: 0x142e38,
        hemiI: 0.72, dir: 0xc8e4e4, dirI: 1.02, sun: null,
        sunCol: 0xffe3a3, halo: 0, stars: false, water: 0x023830,
        cloud: 0x2c4a44, exposure: 1.0, beam: 0.42 },
      dusk: { top: 0x101e52, upper: 0x3d2266, mid: 0xa82e5e, low: 0xe85d1f,
        fog: 0x45305e, fogNear: 240, hemiSky: 0xb8a8e8, hemiGnd: 0x1d3a4a,
        hemiI: 0.8, dir: 0xffa870, dirI: 1.05, sun: [150, 145, -235, 0.55],
        sunCol: 0xeaf2ff, halo: 0, stars: true, water: 0x03403c,
        cloud: 0xa84a78, exposure: 1.02, beam: 0.55 }
    }[mood] || null;
    if (!M || !ctx.refs.skyDome) return;
    ctx.state.mood = mood;
    var geo = ctx.refs.skyDome.geometry, pos = geo.attributes.position,
      col = geo.attributes.color;
    var top = new THREE.Color(M.top), upper = new THREE.Color(M.upper),
      mid = new THREE.Color(M.mid), low = new THREE.Color(M.low),
      c = new THREE.Color();
    // Bands compressed toward the horizon so the saturated upper/top
    // colours enter the visible sky strip of a downward-tilted shot
    // camera instead of leaving a pale peach wash.
    for (var i = 0; i < pos.count; i++) {
      var t = SR.clamp(pos.getY(i) / 320, -0.2, 1);
      if (t < -0.01) c.copy(low).lerp(mid, SR.clamp((t + 0.2) / 0.19, 0, 1));
      else if (t < 0.035) c.copy(mid).lerp(upper, (t + 0.01) / 0.045);
      else c.copy(upper).lerp(top, SR.clamp((t - 0.035) / 0.11, 0, 1));
      col.setXYZ(i, c.r, c.g, c.b);
    }
    col.needsUpdate = true;
    ctx.scene.fog.color.setHex(M.fog); ctx.scene.fog.near = M.fogNear;
    ctx.scene.fog.far = M.fogNear + 300;
    ctx.refs.hemi.color.setHex(M.hemiSky);
    ctx.refs.hemi.groundColor.setHex(M.hemiGnd);
    ctx.refs.hemi.intensity = M.hemiI;
    ctx.refs.sunLight.color.setHex(M.dir);
    ctx.refs.sunLight.intensity = M.dirI;
    if (M.sun) {
      ctx.refs.sunBall.visible = true;
      ctx.refs.sunBall.position.set(M.sun[0], M.sun[1], M.sun[2]);
      ctx.refs.sunBall.scale.setScalar(M.sun[3]);
      ctx.refs.sunBall.material.color.setHex(M.sunCol);
      ctx.refs.sunBall.material.emissive.setHex(M.sunCol);
      ctx.refs.sunHalo.visible = M.halo > 0;
      ctx.refs.sunHalo.position.set(M.sun[0], M.sun[1], M.sun[2] - 3);
      ctx.refs.sunHalo.material.opacity = M.halo;
    } else {
      ctx.refs.sunBall.visible = false;
      ctx.refs.sunHalo.visible = false;
    }
    ctx.refs.stars.visible = M.stars;
    if (ctx.refs.water) ctx.refs.water.material.color.setHex(M.water);
    if (ctx.renderer) ctx.renderer.toneMappingExposure = M.exposure;
    // clouds take the mood tint (base colour remembered once)
    var cloudCol = new THREE.Color(M.cloud);
    (ctx.refs.clouds || []).forEach(function (grp) {
      grp.traverse(function (o) {
        if (!o.isMesh) return;
        if (!o.material.userData.base)
          o.material.userData.base = o.material.color.clone();
        o.material.color.copy(o.material.userData.base).lerp(cloudCol, 0.72);
      });
    });
    // banyan lantern beams burn brighter after dark
    (ctx.refs.beams || []).forEach(function (b) {
      b.material.opacity = M.beam;
    });
  }
});
