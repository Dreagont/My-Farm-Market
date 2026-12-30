import { celebrate } from '../view/celebrations/GrandOpening';
import { requestFocus } from './eventFocus';
import { FeedbackAudio } from '../platform/audio/FeedbackAudio';
import { feedback } from '../view/feedback/receipts';
import { preferencePrefix } from '../ui/profileScope';
import { district, frontier, mapsAt, type Site } from '../content/world';
import type { MapId } from '../core/identity';
import { keyboard } from '../platform/input/keyboard';
import { pointer } from '../platform/input/pointer';
import { hud, type Farm, type HudAction } from '../ui/Hud';
import { anchor } from '../view/world/PlotLayer';
import { hit, walkTo, type Intent } from '../view/world/InteractionController';
import type { Session } from '../view/createPreviewRenderer';
import type { Snapshot } from '../view/CameraController';

export type Play = { farm: Farm; write: boolean; send: (action: string, input?: string) => void };
export function mapSession(
  shell: HTMLElement,
  profile: () => Play,
  id: MapId,
  change: (id: MapId, quality?: string, focus?: string) => void,
  preset: string,
  sky: string,
  focus?: string,
): Session {
  const p = profile().farm;
  const presentation = { limit: (preset === 'Low' ? 8 : 16) as 0 | 8 | 16, effects: true, muted: true };
  const prefs = preferencePrefix + 'feedback';
  try {
    const saved = JSON.parse(localStorage.getItem(prefs) ?? 'null');
    if (saved) {
      if ([0, 8, 16].includes(saved.limit)) presentation.limit = saved.limit;
      presentation.effects = saved.effects !== false;
      presentation.muted = saved.muted !== false;
    }
  } catch {
    /* session defaults */
  }
  const persist = () => {
    try {
      localStorage.setItem(prefs, JSON.stringify(presentation));
    } catch {
      /* session only */
    }
  };
  const map = district(p.stage, id, p.variant, p.tier);
  if (id === 'market' && p.business.market) {
    const shelves = map.sites.filter((s) => s.id.includes('.shelf.'));
    const store = map.sites.find((s) => s.id === 'store')!.box;
    p.business.market.shelves.forEach((r, i) => {
      const site = shelves[i]!;
      Object.assign(site.box, {
        x: store.x + r.x,
        y: store.y + r.y,
        w: r.vertical ? 1 : 2,
        h: r.vertical ? 2 : 1,
      });
      site.entry = { x: site.box.x, y: site.box.y + site.box.h };
      site.name = 'Display ' + (i + 1);
    });
  }
  function target(site: Site) {
    const a = anchor(site);
    if (id === 'market' && site.id === 'store') a.y -= 30;
    return a;
  }
  const key = preferencePrefix + 'mapViews.' + p.saveId + '.' + id;
  return {
    map,
    snapshot() {
      const latest = profile().farm;
      return {
        openingAnimation: focus === 'celebrate',
        commerce: latest.business.market,
        truck: latest.truck.open && latest.sold > 0n,
        rush: latest.rush,
        mega: latest.mega,
        retail: {
          ...presentation,
          goods: latest.goods,
          shelf: Number(latest.shelf),
          serviceMs: latest.serviceMs,
          sale: latest.sale,
        },
        action: latest.lastAction,
        producers: latest.production.units,
        press: latest.press,
        watered: latest.watered,
        carrying: latest.available > 0n,
        stageIndex: latest.stageIndex,
        owned: latest.owned,
        fields: latest.fields,
        tier: latest.tier,
        crops: Object.fromEntries(latest.fields.filter((f) => f.plot).map((f) => [f.plot, f.kind])),
      };
    },
    attach(scene, canvas) {
      const { camera, player } = scene;
      const audio = new FeedbackAudio();
      const rewards = feedback(shell, scene, p, (type) => {
        if (!presentation.muted) audio.play(type);
      });
      const ui = hud(
        shell,
        map,
        () => profile().farm,
        act,
        preset,
        sky,
        persist,
        () => profile().write,
        (quantity) => profile().send('quantity', quantity),
        presentation,
        () => {
          if (!presentation.muted) audio.play('chime');
        },
      );
      const events = new AbortController(),
        options = { signal: events.signal };
      const gesture = () => {
        if (!presentation.muted) audio.unlock();
        else audio.stop();
      };
      shell.addEventListener('click', gesture, options);
      shell.addEventListener('keydown', gesture, options);
      let active = true,
        lastSaved = '',
        saveTime = 0;
      function save() {
        const text = JSON.stringify({ ...camera.snapshot(scene.selection?.id ?? ''), position: player.cell });
        if (text === lastSaved) return;
        try {
          localStorage.setItem(key, text);
          localStorage.setItem(preferencePrefix + 'last.' + p.saveId, id);
          lastSaved = text;
        } catch {
          /* Device preferences are optional. */
        }
      }
      function select(s?: Site, message?: string) {
        scene.select(s);
        ui.select(s, message);
        const target = s && frontier(map, profile().farm.owned).has(s.id) ? s.id : undefined;
        const panel = shell.querySelector<HTMLElement>('.farm-panel')!;
        panel.dataset.plot = target ?? '';
        panel.dataset.selected = s?.id ?? '';
        const buy = panel.querySelector<HTMLButtonElement>('[data-action=buy]');
        if (buy) {
          buy.hidden = !!s && !target;
          const next = target ?? frontier(map, profile().farm.owned).keys().next().value;
          const name = map.sites.find((t) => t.id === next)?.name;
          buy.title = name ? 'Purchase ' + name : '';
          const label = panel.querySelector<HTMLElement>('.parcel-target');
          const cost = panel.querySelector<HTMLElement>('.parcel-cost');
          if (cost) cost.hidden = buy.hidden;
          if (label) {
            label.hidden = buy.hidden;
            label.textContent = buy.title;
          }
          const reason = panel.querySelector<HTMLElement>('#why-buy');
          if (reason) reason.hidden = buy.hidden;
        }
      }
      function restore() {
        if (id === 'market') camera.restoreDetail(target(map.sites.find((s) => s.id === 'store')!));
        else camera.restoreDetail({ x: player.foot.x, y: 195 });
        try {
          const data = JSON.parse(localStorage.getItem(key) ?? 'null') as
            (Snapshot & { position?: { x: number; y: number } }) | null;
          if (!data) return;
          const pos = data.position;
          if (pos && Number.isInteger(pos.x) && Number.isInteger(pos.y) && player.grid.open(pos.x, pos.y))
            player.position = { ...pos };
          camera.restore(data, player.foot);
          select(
            map.sites.find(
              (s) =>
                s.id === data.selection && s.type !== 'tree' && (id === 'market' || s.type !== 'fixture'),
            ),
          );
        } catch {
          /* Damaged preferences leave the spawn and current save intact. */
        }
      }
      function resolve(siteId: string): Intent | undefined {
        const { farm: f, write } = profile();
        if (!write || f.saveId !== p.saveId) return;
        const field = f.fields.find((item) => item.plot === siteId);
        if (field) {
          const action = {
            empty: 'plant',
            ripe: 'harvest',
            growing: field.watered ? 'inspect' : 'water',
            output_blocked: 'pending',
          }[field.kind];
          return {
            entity: field.id,
            cycle: field.cycleId,
            quantity: '1',
            action: action === 'plant' && (field.building === 'orchard' || f.plots > 1) ? 'inspect' : action,
          };
        }
        if (siteId === 'store' && f.stock)
          return { entity: f.storeId, cycle: '', quantity: String(f.stock), action: 'stock' };
        if (siteId === 'store' || siteId === 'warehouse')
          return { entity: siteId, cycle: '', quantity: '0', action: 'inventory' };
        if (map.sites.some((s) => s.id === siteId))
          return { entity: siteId, cycle: '', quantity: '', action: 'inspect' };
      }
      function interact() {
        const site =
          scene.selection ??
          map.sites.find(
            (s) =>
              s.type !== 'tree' &&
              s.type !== 'fixture' &&
              Math.hypot(s.entry.x - player.position.x, s.entry.y - player.position.y) <= 1.5,
          );
        if (!site) {
          ui.select(undefined, 'Select a garden, stall or service first.');
          return;
        }
        select(site);
        if (camera.overview) {
          camera.restoreDetail(target(site));
          return;
        }
        if (!profile().write) {
          ui.select(site, 'Viewing only. Check the save panel for details.');
          return;
        }
        camera.restoreDetail(player.foot, true);
        walkTo(
          player,
          site,
          resolve,
          (intent) => {
            if (!active) return;
            player.facing = 'up';
            if (intent.action === 'inventory') ui.inventory();
            else if (intent.action === 'inspect') ui.manage(site);
            else profile().send(intent.action, JSON.stringify(intent));
            ui.select(site);
          },
          () => ui.select(site, 'This place changed. Select it again.'),
        );
      }
      function act(action: HudAction, value?: string) {
        if (!active) return;
        if (action === 'switch' || action === 'recap') {
          const target = action === 'recap' || value === 'market' ? 'market' : 'farm_home';
          if (target !== id || action === 'recap') {
            cancel();
            change(target, undefined, action === 'recap' ? 'celebrate' : undefined);
          } else canvas.focus();
          return;
        }
        if (action === 'command') {
          profile().send(action, value);
          return;
        }
        if (ui.modal.open && profile().farm.priority === 'mega') return;
        if (action === 'quality') {
          change(id, value);
          return;
        }
        if (action === 'map') {
          camera.restoreDetail(player.foot, true);
        }
        if (action === 'focus' || action === 'watch') {
          if (value?.includes('|')) {
            const [district, siteId] = value.split('|');
            if (district !== id && (district === 'market' || district === 'farm_home')) {
              cancel();
              change(district, undefined, siteId);
              return;
            }
            value = siteId;
          }
          const site = map.sites.find((s) => s.id === value);
          if (!site && value && p.stage === 'growing') {
            cancel();
            change(id === 'market' ? 'farm_home' : 'market', undefined, value);
            return;
          }
          if (
            site &&
            requestFocus(camera, ui.modal.open ? profile().farm.priority : 'none', 'player', target(site))
          ) {
            player.cancel();
            select(action === 'watch' ? undefined : site);
          }
        }
        if (action === 'interact') interact();
        if (action === 'fit') camera.fit();
        if (action === 'detail')
          camera.restoreDetail(scene.selection ? target(scene.selection) : player.foot);
        if (action === 'follow') camera.restoreDetail(player.foot, true);
        canvas.focus({ preventScroll: true });
      }
      const keys = keyboard(canvas, {
        start() {
          player.steer();
          select();
          camera.restoreDetail(player.foot, true);
        },
        escape() {
          player.cancel();
          mouse.cancel();
          select();
        },
        interact,
        map(index) {
          const requested = (
            p.stage === 'growing' ? ['market', 'farm_home'][index] : mapsAt(profile().farm.stage)[index]?.id
          ) as MapId | undefined;
          if (requested === id) act('map');
          else if (requested) {
            cancel();
            change(requested);
          } else ui.select(scene.selection, 'That district is still locked.');
        },
      });
      const mouse = pointer(canvas, {
        click(point) {
          const world = camera.world(point),
            site = hit(map, world);
          keys.cancel();
          player.cancel();
          select(site);
          if (camera.overview || camera.scale <= camera.fitScale) {
            camera.restoreDetail(site ? anchor(site) : world);
            return;
          }
          if (site) {
            player.go(site.entry);
            return;
          }
          const goal = { x: Math.floor(world.x / 16), y: Math.floor(world.y / 16) };
          if (!player.go(goal)) ui.select(undefined, 'No path here. Use the bridge to cross the river.');
        },
        wheel(point, pixels) {
          camera.wheel(point, pixels, matchMedia('(prefers-reduced-motion: reduce)').matches);
        },
        pan(x, y) {
          camera.pan(x, y);
        },
        hover(point) {
          canvas.style.cursor = point && hit(map, camera.world(point)) ? 'pointer' : '';
        },
      });
      const cancel = () => {
        keys.cancel();
        mouse.cancel();
        player.cancel();
        save();
      };
      window.addEventListener('blur', cancel, options);
      window.addEventListener('pagehide', save, options);
      document.addEventListener('visibilitychange', cancel, options);
      shell.addEventListener(
        'pointerdown',
        (e) => {
          if (e.target !== canvas) cancel();
        },
        { ...options, capture: true },
      );
      shell.addEventListener(
        'focusin',
        (e) => {
          if (e.target !== canvas) cancel();
        },
        options,
      );
      restore();
      ui.select(scene.selection);
      if (!shell.querySelector('dialog[open]')) canvas.focus({ preventScroll: true });
      if (focus) act('focus', focus === 'celebrate' ? 'store' : focus);
      const dismiss =
        focus === 'celebrate' ? celebrate(canvas, p.plots, presentation.effects, p.rush.opening) : undefined;
      save();
      let previous = '';
      return {
        step(ms) {
          if (!active) return;
          const f = profile().farm;
          rewards.update(f, presentation.effects);
          const state = [f.kind, f.watered, f.stock, f.plots, f.shelf, f.revision].join('/');
          if (previous !== state) {
            select(scene.selection);
            previous = state;
          }
          if (!ui.modal.open && !document.hidden) {
            player.step(ms / 1000, keys.direction);
            camera.step(ms);
            if (camera.follow) camera.focus(player.foot);
          }
          ui.update(camera.scale);
          if ((saveTime += ms) >= 500) {
            saveTime = 0;
            save();
          }
        },
        dispose() {
          if (!active) return;
          active = false;
          cancel();
          dismiss?.();
          events.abort();
          audio.dispose();
          rewards.dispose();
          keys.dispose();
          mouse.dispose();
          ui.dispose();
        },
      };
    },
  };
}
