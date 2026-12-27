export function newRun(route) {
  return { distance: 0, time: route.timeLimit, lane: 1, hits: 0, next: 0, status: 'running' };
}

export function move(run, direction) {
  if (run.status === 'running') run.lane = Math.max(0, Math.min(2, run.lane + direction));
}

export function advance(run, route, seconds) {
  if (run.status !== 'running') return;
  // Process crossings in order so a collision can end the run before a later bonus.
  let remaining = seconds;
  while (remaining > 0 && run.status === 'running') {
    const object = route.objects[run.next];
    const target = Math.min(route.length, object?.at ?? route.length);
    const travel = (target - run.distance) / route.speed;
    const elapsed = Math.min(travel, remaining, run.time);
    run.distance += elapsed * route.speed;
    run.time -= elapsed;
    remaining -= elapsed;
    if (run.time <= 0) {
      run.status = 'lost';
      break;
    }
    if (elapsed !== travel) break;
    run.distance = target;
    if (object?.at === target) {
      run.next++;
      if (object.lane === run.lane) {
        if (object.type === 'bonus') run.time += 2;
        else { run.hits++; run.time = Math.max(0, run.time - 4); }
      }
    }
    if (run.time === 0) run.status = 'lost';
    else if (target === route.length) run.status = 'won';
  }
}
