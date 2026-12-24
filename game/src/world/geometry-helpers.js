// Small shared geometry helpers for the low-poly builders.
SR.register('geometry-helpers', {
  box: function (w, h, d, color, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
      SR.get('palette-materials').mat(color));
    m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  cone: function (r, h, color, x, y, z, seg) {
    var m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg || 7),
      SR.get('palette-materials').mat(color));
    m.position.set(x || 0, y || 0, z || 0); m.castShadow = true;
    return m;
  },
  cyl: function (rt, rb, h, color, x, y, z, seg) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 9),
      SR.get('palette-materials').mat(color));
    m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  ball: function (r, color, x, y, z, glow) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9),
      SR.get('palette-materials').mat(color, { emissive: color, glow: glow || 0 }));
    m.position.set(x || 0, y || 0, z || 0);
    return m;
  }
});
