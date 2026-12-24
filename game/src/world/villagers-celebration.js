// Villagers with lanterns: a celebration group under bunting at
// Lantern Head (the debrief arrival) plus a few greeters at other
// village docks, so deliveries land among people, not empty hills.
SR.register('villagers-celebration', {
  build: function (ctx) {
    var g = SR.get('geometry-helpers'), d = SR.get('world-data');
    ctx.refs.villagers = [];
    var self = this;
    function villager(x, z, color, yaw, scale) {
      var v = new THREE.Group();
      var y = Math.max(d.heightAt(x, z), 0.55);
      v.position.set(x, y, z); v.rotation.y = yaw;
      v.add(g.cyl(0.42, 0.72, 1.65, color, 0, 0.95, 0, 9));
      v.add(g.ball(0.4, 0xe9a06b, 0, 2.12, 0.06));
      v.add(g.cone(0.48, 0.7, 0x5d4028, 0, 2.52, -0.06, 9));
      var arm = g.cyl(0.1, 0.12, 1.05, color, -0.62, 1.95, 0.22, 7);
      arm.rotation.z = 0.85; v.add(arm);
      v.add(g.ball(0.27, 0xffb03a, -1.08, 2.42, 0.3, 1.2));
      var arm2 = g.cyl(0.1, 0.12, 0.95, color, 0.56, 1.25, 0.18, 7);
      arm2.rotation.z = -0.5; v.add(arm2);
      v.scale.setScalar(scale || 1.25);
      v.userData = { baseY: y, phase: x * 1.7 + z };
      ctx.scene.add(v); ctx.refs.villagers.push(v);
      return v;
    }
    // celebration arc at Lantern Head, facing the arriving keeper
    villager(30.0, -15.2, 0x17616e, 2.6, 1.8);
    villager(33.2, -16.6, 0xd9a84d, 2.9, 1.75);
    villager(28.2, -17.8, 0xb34a32, 2.3, 1.7);
    villager(35.2, -19.2, 0x7fd4c1, 3.1, 1.65);
    villager(31.2, -19.6, 0xf2e2c4, 2.7, 1.6);
    // greeters at two other docks
    villager(-13.5, 5.5, 0x17616e, 1.2, 1.25);
    villager(4.5, 26.5, 0xd9a84d, 0.4, 1.25);
    villager(-27.5, -22.5, 0xf2e2c4, 2.0, 1.25);
    // bunting between two poles over the celebration
    var p1 = new THREE.Vector3(28.5, Math.max(d.heightAt(28.5, -17.5), 0.55), -17.5);
    var p2 = new THREE.Vector3(36.5, Math.max(d.heightAt(36.5, -21), 0.55), -21);
    [p1, p2].forEach(function (p) {
      ctx.scene.add(g.cyl(0.09, 0.12, 6.4, 0x4a3524, p.x, p.y + 3.2, p.z, 7));
      ctx.scene.add(g.ball(0.34, 0xffb03a, p.x, p.y + 6.6, p.z, 1.2));
    });
    var flagColors = [0xd93a22, 0xffc24d, 0x7fd4c1, 0xf5ead2];
    for (var i = 0; i <= 12; i++) {
      var t = i / 12;
      var x = SR.lerp(p1.x, p2.x, t), z = SR.lerp(p1.z, p2.z, t);
      var y = SR.lerp(p1.y, p2.y, t) + 6.3 - Math.sin(Math.PI * t) * 1.15;
      var flag = g.box(0.62, 0.85, 0.06, flagColors[i % 4], x, y - 0.45, z);
      flag.rotation.y = Math.atan2(p2.x - p1.x, p2.z - p1.z);
      ctx.scene.add(flag);
      if (i % 2 === 0) ctx.scene.add(g.ball(0.2, 0xffd97a, x, y - 1.05, z, 1.3));
    }
    void self;
  },
  update: function (ctx, t) {
    (ctx.refs.villagers || []).forEach(function (v) {
      v.position.y = v.userData.baseY +
        Math.abs(Math.sin(t * 3.4 + v.userData.phase)) * 0.16;
      v.rotation.z = Math.sin(t * 3.4 + v.userData.phase) * 0.045;
    });
  }
});
