import type { Point } from '../../content/world';
export function pointer(
  canvas: HTMLCanvasElement,
  actions: {
    click(p: Point): void;
    pan(dx: number, dy: number): void;
    wheel(p: Point, pixels: number): void;
    hover(p: Point | null): void;
  },
) {
  const controller = new AbortController(),
    options = { signal: controller.signal };
  let press: { id: number; button: number; start: Point; last: Point } | undefined;
  function position(e: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  function cancel() {
    const old = press;
    press = undefined;
    if (old && canvas.hasPointerCapture(old.id)) canvas.releasePointerCapture(old.id);
    canvas.style.cursor = '';
  }
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if ((e.button !== 0 && e.button !== 1) || !e.isPrimary || press) return;
      e.preventDefault();
      canvas.focus({ preventScroll: true });
      const p = position(e);
      press = { id: e.pointerId, button: e.button, start: p, last: p };
      canvas.setPointerCapture(e.pointerId);
      if (e.button === 1) canvas.style.cursor = 'grabbing';
    },
    options,
  );
  function move(e: PointerEvent) {
    const p = position(e);
    if (!press) {
      actions.hover(p);
      return;
    }
    if (press.id !== e.pointerId) return;
    if (press.button === 1) actions.pan(p.x - press.last.x, p.y - press.last.y);
    else if (Math.hypot(p.x - press.start.x, p.y - press.start.y) > 8) return cancel();
    press.last = p;
  }
  canvas.addEventListener('pointermove', move, options);
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (!press || press.id !== e.pointerId) return;
      move(e);
      const click = press && press.button === 0 && e.button === 0;
      cancel();
      if (click && document.elementFromPoint(e.clientX, e.clientY) === canvas) actions.click(position(e));
    },
    options,
  );
  canvas.addEventListener('pointerleave', () => actions.hover(null), options);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      cancel();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? canvas.clientHeight : 1;
      actions.wheel(position(e), e.deltaY * unit);
    },
    { ...options, passive: false },
  );
  for (const type of ['pointercancel', 'lostpointercapture']) canvas.addEventListener(type, cancel, options);
  for (const type of ['blur', 'resize']) window.addEventListener(type, cancel, options);
  return {
    cancel,
    dispose() {
      cancel();
      controller.abort();
    },
  };
}
