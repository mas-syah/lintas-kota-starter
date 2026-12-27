import { route } from './route.mjs';
import { newRun, move, advance } from './rules.mjs';

const byId = id => document.getElementById(id);
const canvas = byId('track');
const ctx = canvas.getContext('2d');
const sight = 155;
let run = newRun(route);
run.status = 'ready';

function paintRect(color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function project(distance, lane) {
  const depth = (1 - distance / sight) ** 2;
  return { x: 360 + (lane - 1) * (30 + 145 * depth), y: 155 + depth * 251, size: 8 + 45 * depth };
}

function road() {
  paintRect('#aad3da', 0, 0, 720, 440);
  paintRect('#729360', 0, 155, 720, 285);
  ctx.fillStyle = '#263942';
  ctx.beginPath();
  ctx.moveTo(310, 155);
  ctx.lineTo(410, 155);
  ctx.lineTo(679, 440);
  ctx.lineTo(41, 440);
  ctx.fill();
  for (const lane of [.5, 1.5]) {
    for (let d = 12 - run.distance % 12; d + 4 < sight; d += 12) {
      const near = project(d, lane);
      const far = project(d + 4, lane);
      ctx.strokeStyle = '#f5eac8';
      ctx.lineWidth = near.size / 12;
      ctx.beginPath();
      ctx.moveTo(near.x, near.y);
      ctx.lineTo(far.x, far.y);
      ctx.stroke();
    }
  }
}

function draw() {
  road();
  for (let i = route.objects.length - 1; i >= run.next; i--) {
    const object = route.objects[i];
    const distance = object.at - run.distance;
    if (distance < 0 || distance > sight) continue;
    const { x, y, size } = project(distance, object.lane);
    const bonus = object.type === 'bonus';
    paintRect(bonus ? '#f3c568' : '#a53c37', x - size / 2, y - size, size, size);
    paintRect(bonus ? '#80591e' : '#e1b7a2', x - size / 4, y - size * .77, size / 2, size / 5);
  }
  const player = project(0, run.lane);
  paintRect('#f6f2dd', player.x - 14, player.y - 42, 28, 42);
  paintRect('#167d89', player.x - 10, player.y - 33, 20, 25);
  byId('distance').textContent = Math.floor(run.distance) + ' / ' + route.length + ' m';
  byId('time').textContent = Math.ceil(run.time) + ' dtk';
  byId('hits').textContent = run.hits + ' senggolan';
}

byId('route').textContent = route.name;
byId('start').addEventListener('click', () => {
  run = newRun(route);
  byId('message').textContent = 'Kotak merah mengurangi 4 detik. Kotak kuning menambah 2 detik.';
  byId('start').textContent = 'Ulangi';
});
for (const [id, direction] of [['left', -1], ['right', 1]]) {
  byId(id).addEventListener('click', () => move(run, direction));
}
document.addEventListener('keydown', event => {
  if (run.status !== 'running' || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  if (!event.repeat) move(run, event.key === 'ArrowLeft' ? -1 : 1);
});

let previous;
function frame(now) {
  const before = run.status;
  const elapsed = previous === undefined ? 0 : Math.min((now - previous) / 1000, .05);
  previous = now;
  if (!document.hidden) advance(run, route, elapsed);
  if (before !== run.status) byId('message').textContent = run.status === 'won' ? 'Sampai tujuan!' : 'Waktunya habis. Coba lagi.';
  draw();
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { previous = undefined; });
requestAnimationFrame(frame);
