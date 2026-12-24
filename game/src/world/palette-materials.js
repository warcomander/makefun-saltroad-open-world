// Sunset saltmarsh palette: saturated layers that hold at distance.
SR.register('palette-materials', {
  mat: function (color, opts) {
    opts = opts || {};
    return new THREE.MeshLambertMaterial({ color: color,
      emissive: opts.emissive || 0x000000, emissiveIntensity: opts.glow || 0,
      transparent: !!opts.alpha, opacity: opts.alpha || 1,
      side: opts.double ? THREE.DoubleSide : THREE.FrontSide });
  },
  COLORS: { vermilion: 0xd93a22, lantern: 0xffc24d, stone: 0x8a7f72,
    wood: 0x6b4a2f, sail: 0xf5ead2, roof: 0xb34a32, teal: 0x1d7a8c }
});
