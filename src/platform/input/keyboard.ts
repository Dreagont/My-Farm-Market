import type { Point } from '../../content/world';
const directions: Record<string, Point> = {
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
};
export function keyboard(
  canvas: HTMLCanvasElement,
  actions: { start(): void; escape(): void; interact(): void; map(index: number): void },
) {
  const controller = new AbortController(),
    options = { signal: controller.signal };
  let held = '';
  function cancel() {
    held = '';
  }
  canvas.addEventListener(
    'keydown',
    (e) => {
      if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.toLowerCase();
      if (!['w', 'a', 's', 'd', 'e', 'escape', '1', '2', '3'].includes(key)) return;
      e.preventDefault();
      if (e.repeat) return;
      if (key in directions) {
        held = key;
        actions.start();
      } else if (key === 'e') actions.interact();
      else if (key === 'escape') {
        cancel();
        actions.escape();
      } else actions.map(Number(key) - 1);
    },
    options,
  );
  canvas.addEventListener(
    'keyup',
    (e) => {
      if (e.key.toLowerCase() === held) cancel();
    },
    options,
  );
  canvas.addEventListener('blur', cancel, options);
  window.addEventListener('blur', cancel, options);
  return {
    get direction() {
      return directions[held] ?? null;
    },
    cancel,
    dispose() {
      cancel();
      controller.abort();
    },
  };
}
