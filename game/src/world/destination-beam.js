// Destination beam: a vertical pillar of lantern light over the task
// village, visible across the whole archipelago. It is the landmark
// pull made literal — wherever you stand, the road's end glows.
SR.register('destination-beam', {
  build: function (ctx) {
    var beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 2.9, 46, 14, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffc24d, transparent: true,
        opacity: 0.58, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.set(38, 23, -26);
    ctx.scene.add(beam); ctx.refs.destBeam = beam;
    var core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.9, 46, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true,
        opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }));
    core.position.copy(beam.position);
    ctx.scene.add(core); ctx.refs.destBeamCore = core;
    var ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.32, 8, 28),
      SR.get('palette-materials').mat(0xffc24d,
        { emissive: 0xffc24d, glow: 1.1 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(38, 1.2, -26);
    ctx.scene.add(ring); ctx.refs.destRing = ring;
  },
  update: function (ctx, t) {
    var task = ctx.state.task;
    if (!task || !ctx.refs.destBeam) return;
    var d = SR.get('world-data'), isl = d.island(task.island);
    var done = ctx.state.delivered.indexOf(task.id) >= 0;
    ctx.refs.destBeam.visible = !done;
    ctx.refs.destBeamCore.visible = !done;
    ctx.refs.destRing.visible = !done;
    if (done) return;
    ctx.refs.destBeam.position.set(isl.x, 23, isl.z);
    ctx.refs.destBeamCore.position.set(isl.x, 23, isl.z);
    ctx.refs.destRing.position.set(isl.x, 1.2 + Math.sin(t * 2) * 0.35, isl.z);
    ctx.refs.destRing.rotation.z = t * 0.7;
    ctx.refs.destBeam.material.opacity = 0.56 + Math.sin(t * 2.4) * 0.1;
  }
});
