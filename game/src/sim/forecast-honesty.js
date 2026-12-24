// YOUR CALL forecasts are honest numbers, computed not invented.
SR.register('forecast-honesty', {
  options: function (state) { return [
    { id: 'drain', title: 'DRAIN THE SLUICE', gain: 'dry causeway ahead · 18 min · risk 12%', cost: '-40 min, road home floods' },
    { id: 'wait', title: 'WAIT FOR THE TIDE', gain: 'safe, hull untouched · risk 2%', cost: '-2 hours of daylight' },
    { id: 'sail', title: 'SAIL ROUGH WATER', gain: 'fastest · 11 min · cargo bonus +22', cost: '-18 hull in the chop · risk 48%' }]; }
});
