// Golden-monsoon mangrove delta palette: saturated layers that hold at distance.
SR.register('palette-materials', {
  mat: function (color, opts) {
    opts = opts || {};
    return new THREE.MeshLambertMaterial({ color: color,
      emissive: opts.emissive || 0x000000, emissiveIntensity: opts.glow || 0,
      transparent: !!opts.alpha, opacity: opts.alpha || 1,
      side: opts.double ? THREE.DoubleSide : THREE.FrontSide });
  },
  COLORS: { vermilion: 0xf07d1e, lantern: 0xffc24d, stone: 0x6e5a44,
    wood: 0x6b4a2f, sail: 0xf5ead2, roof: 0xc9a24d, teal: 0x067a5e,
    bamboo: 0xd9a84d, bambooGreen: 0x7a9a3a, thatch: 0xc9a24d,
    canopy: 0x0a5c28, canopyLight: 0x128a34, emerald: 0x045c4c }
});
