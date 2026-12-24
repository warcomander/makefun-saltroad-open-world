// Walk cycle with weight: bob, boot swing, arm swing, scarf flutter.
SR.register('keeper-walk-anim', {
  update: function (ctx, t) {
    var k = ctx.refs.keeper, p = ctx.refs.keeperParts;
    if (!k || !p) return;
    var moving = ctx.state.moving ? 1 : 0;
    var ph = t * 7.5;
    k.position.y = ctx.state.keeperY + Math.abs(Math.sin(ph)) * 0.14 * moving
      + Math.sin(t * 1.6) * 0.03;
    p.bootL.position.z = Math.sin(ph) * 0.5 * moving;
    p.bootR.position.z = -Math.sin(ph) * 0.5 * moving;
    p.bootL.position.y = 0.28 + Math.max(0, Math.sin(ph)) * 0.3 * moving;
    p.bootR.position.y = 0.28 + Math.max(0, -Math.sin(ph)) * 0.3 * moving;
    p.armR.rotation.x = Math.sin(ph) * 0.4 * moving;
    p.armL.rotation.z = Math.sin(t * 1.9) * 0.07 + Math.sin(ph) * 0.08 * moving;
    p.armL.rotation.x = Math.sin(t * 1.4) * 0.05;
    if (p.pennant) p.pennant.rotation.y = Math.sin(t * 4.2) * 0.35;
    p.scarfTail.rotation.x = Math.sin(t * 3.1) * 0.22 - moving * 0.3;
    p.lampCore.material.emissiveIntensity = 1.05 + Math.sin(t * 5.3) * 0.2;
  }
});
