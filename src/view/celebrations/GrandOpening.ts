import { eventArt, eventSizes } from '../../content/eventArt';
import './opening.css';

// Purely presentational. The host mounts this after the durable expansion.
export function celebrate(canvas: HTMLCanvasElement, owned: number, effects: boolean, ticket: boolean) {
  const d = document.createElement('dialog');
  d.className = 'grand-opening';
  d.setAttribute('aria-label', 'Grand Opening');
  const title = document.createElement('strong'),
    summary = document.createElement('span');
  title.textContent = 'Grand Opening';
  summary.textContent =
    'Tier 4 · Market open · ' +
    owned +
    ' plots retained · ' +
    (ticket ? 'Rush ticket saved' : 'Rush ticket used');
  const skip = document.createElement('button');
  skip.textContent = 'Skip celebration';
  const van = document.createElement('canvas');
  [van.width, van.height] = eventSizes.export;
  const c = van.getContext('2d')!;
  eventArt('export', (color, ...args) => {
    c.fillStyle = color;
    c.fillRect(...args);
  });
  const ribbon = document.createElement('div');
  ribbon.append(title, summary);
  d.append(van, ribbon, skip);
  for (let i = 0; i < 46; i++) {
    const bit = document.createElement('i');
    bit.style.left = 5 + ((i * 37) % 90) + '%';
    bit.style.background = ['#ff6761', '#ffe380', '#7cddbc', '#ffecb7'][i % 4]!;
    bit.style.animationDelay = 2700 + (i % 7) * 55 + 'ms';
    d.append(bit);
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || !effects;
  if (reduced) d.classList.add('still');
  document.body.append(d);
  d.showModal();
  skip.focus();
  const end = window.setTimeout(close, reduced ? 2400 : 3800);
  function close() {
    clearTimeout(end);
    document.removeEventListener('visibilitychange', close);
    if (!d.isConnected) return;
    d.close();
    d.remove();
    canvas.focus({ preventScroll: true });
  }
  skip.onclick = close;
  d.oncancel = close;
  document.addEventListener('visibilitychange', close);
  return close;
}
