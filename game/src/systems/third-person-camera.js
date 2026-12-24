// Third-person camera that frames the distance: keeper low-left,
// horizon and landmarks ahead, mouse drag orbits.
SR.register('third-person-camera', {
  update: function (ctx, t) {
    if (ctx.state.shotCam) return;
    var st = ctx.state, cam = ctx.camera;
    var target = st.mode === 'sail' ? ctx.refs.skiff.position : ctx.refs.keeper.position;
    var back = st.mode === 'sail' ? 19 : 13.5;
    var cx = target.x - Math.sin(st.camYaw) * back;
    var cz = target.z - Math.cos(st.camYaw) * back;
    cam.position.lerp(new THREE.Vector3(cx, target.y + 7.5, cz), 0.08);
    cam.lookAt(target.x + Math.sin(st.camYaw) * 14, target.y + 2.2,
      target.z + Math.cos(st.camYaw) * 14);
  }
});
