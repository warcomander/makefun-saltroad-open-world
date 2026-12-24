// The archipelago itself: one heightfield from world-data, vertex
// coloured sand -> grass -> rock -> salt so terrain reads at distance.
SR.register('island-heightfield', {
  build: function (ctx) {
    var d = SR.get('world-data'), SIZE = 240, SEG = 120;
    var geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    var pos = geo.attributes.position, cols = [];
    var sand = new THREE.Color(0xe0a84e), grass = new THREE.Color(0x1f7a26),
        deep = new THREE.Color(0x14632a), rock = new THREE.Color(0x7d6a58),
        salt = new THREE.Color(0xf2ead8), bed = new THREE.Color(0x1d5a66),
        c = new THREE.Color();
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), z = pos.getZ(i), h = d.heightAt(x, z);
      h += Math.sin(x * 0.55) * Math.cos(z * 0.5) * 0.14 * Math.max(0, h);
      pos.setY(i, h);
      if (h < 0.25) c.copy(bed).lerp(sand, SR.clamp((h + 1.4) / 1.65, 0, 1));
      else if (h < 0.85) c.copy(sand);
      else if (h < 2.6) c.copy(grass).lerp(deep, SR.clamp((h - 0.85) / 1.75, 0, 1));
      else if (h < 4.4) c.copy(deep).lerp(rock, SR.clamp((h - 2.6) / 1.8, 0, 1));
      else c.copy(rock).lerp(salt, SR.clamp((h - 4.4) / 2.2, 0, 1));
      var jitter = 0.94 + ((i * 37) % 13) / 13 * 0.12;
      cols.push(c.r * jitter, c.g * jitter, c.b * jitter);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    var ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    ground.receiveShadow = true;
    ctx.scene.add(ground);
  }
});
