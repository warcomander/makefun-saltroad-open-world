// Four winds; each one trims the skiff differently.
SR.register('wind-rose', {
  WINDS: ['north wind', 'east wind', 'south wind', 'west wind'], trim: function (wind, heading) { return 0.75 + 0.45 * Math.abs(Math.cos(heading - wind * Math.PI / 2)); }
});
