// Deliver oil/medicine to the task village: salvage + tide chart out,
// lantern refilled, debrief earned. The circular economy closes here.
SR.register('task-delivery', {
  check: function (ctx) {
    var st = ctx.state;
    if (!st.task || st.phase !== 'explore') return false;
    var isl = SR.get('world-data').island(st.task.island);
    var k = st.mode === 'sail' ? ctx.refs.skiff.position : ctx.refs.keeper.position;
    if (SR.dist2d(k.x, k.z, isl.x, isl.z) > 11) return false;
    var gain = SR.get('salvage-economy').deliver(st, st.task);
    st.delivered.push(st.task.id);
    SR.get('lantern-oil-burn').refill(st, st.task);
    st.grade = SR.get('grade-scoring').grade(st);
    ctx.toast(st.task.name + ' lit! +' + gain + ' salvage, +1 tide chart');
    SR.get('procedural-bells').play(ctx, 880);
    SR.get('debrief-panel').show(ctx);
    SR.get('state-machine').setPhase(ctx, 'debrief');
    return true;
  }
});
