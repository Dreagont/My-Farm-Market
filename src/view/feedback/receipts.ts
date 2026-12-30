import type { farm } from '../../sim/queries';
import { anchor } from '../world/PlotLayer';
import type { WorldScene } from '../world/WorldScene';

type Farm = ReturnType<typeof farm>;
export function feedback(shell: HTMLElement, scene: WorldScene, initial: Farm, cue: (type: string) => void) {
  let action = initial.lastAction?.eventId,
    sale = initial.sale?.eventId,
    press = initial.press?.state;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set<HTMLElement>();
  function travel(siteId: string, coin: boolean, qty: bigint, sku?: string) {
    const site = scene.map.sites.find((s) => s.id === siteId);
    const target = shell.querySelector(coin ? '.amount' : '.farm-tools button:nth-child(6)');
    const canvas = shell.querySelector('canvas[data-world]');
    if (!site || !target || !canvas) return;
    const origin = scene.camera.screen(anchor(site)),
      bounds = canvas.getBoundingClientRect();
    const dest = target.getBoundingClientRect();
    if (origin.x < 0 || origin.x > bounds.width || origin.y < 0 || origin.y > bounds.height) return;
    const x = bounds.x + origin.x,
      y = bounds.y + origin.y;
    const dx = dest.x + 20 - x,
      dy = dest.y + 16 - y;
    const point = (u: number, v: number) =>
      'translate(' + Math.round(x + dx * u) + 'px,' + Math.round(y + dy * u - v) + 'px)';
    for (let k = 0; k < (coin ? 1 : Math.min(3, Number(qty))); k++) {
      if (active.size >= 5) return;
      const marker = document.createElement('span');
      marker.className = 'flight ' + (coin ? 'money' : 'produce');
      marker.setAttribute('aria-hidden', 'true');
      if (!coin && sku) {
        marker.className = 'flight money';
        marker.style.backgroundImage =
          'url("' + import.meta.env.BASE_URL + 'assets/sprites/product.' + sku + '.icon.png")';
      }
      if (!k) marker.textContent = '+' + qty.toLocaleString('en-US');
      shell.append(marker);
      active.add(marker);
      const flight = marker.animate(
        [
          { transform: point(0, 0), opacity: 1 },
          { transform: point(0.42, 55 + k * 24), opacity: 1 },
          { transform: point(1, 0), opacity: 0.35 },
        ],
        { duration: coin ? 600 : 450, delay: k * 26, easing: 'ease-in-out' },
      );
      flight.onfinish = () => {
        flight.onfinish = null;
        active.delete(marker);
        marker.remove();
      };
    }
  }
  return {
    update(p: Farm, enabled: boolean) {
      const animate = enabled && !reduced.matches && !document.hidden;
      if (p.lastAction?.eventId !== action) {
        action = p.lastAction?.eventId;
        if (p.lastAction) {
          const { type, qty } = p.lastAction;
          if (type !== 'AcknowledgeChest') cue(type);
          const field = p.fields.find((f) => f.id === p.lastAction?.targetId);
          if (animate && type === 'Harvest' && field && field.kind !== 'output_blocked')
            travel(field.plot, false, qty, p.lastAction.sku);
        }
      }
      if (p.sale?.eventId !== sale) {
        sale = p.sale?.eventId;
        if (p.sale) {
          cue('RetailSaleRecorded');
          if (animate) travel('store', true, p.sale.total);
        }
      }
      if (p.press?.state !== press) {
        press = p.press?.state;
        if (press === 'ready') cue('Juice');
      }
    },
    dispose() {
      for (const el of active) {
        for (const animation of el.getAnimations()) {
          animation.onfinish = null;
          animation.cancel();
        }
        el.remove();
      }
      active.clear();
    },
  };
}
