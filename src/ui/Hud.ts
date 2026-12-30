import { familyPanels } from './FamilyPanels';
import { cropName } from '../content/crops';
import { toolIcon } from './toolIcon';
import { hintKey } from './profileScope';
import { inventoryPanel } from './InventoryPanel';
import { control, units, number } from './components/controls';
import { panelManager } from './PanelManager';
import type { farm } from '../sim/queries';
import type { District, Site } from '../content/world';
import { frontier } from '../content/world';

export type Farm = ReturnType<typeof farm>;
export type HudAction =
  | 'fit'
  | 'detail'
  | 'follow'
  | 'interact'
  | 'quality'
  | 'watch'
  | 'focus'
  | 'map'
  | 'command'
  | 'switch'
  | 'recap';
const line = (text: string) => {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
};
export function hud(
  shell: HTMLElement,
  map: District,
  profile: () => Farm,
  act: (action: HudAction, value?: string) => void,
  preset: string,
  sky: string,
  persist: () => void,
  write: () => boolean,
  stock: (qty: string) => void,
  options: { limit: 0 | 8 | 16; effects: boolean; muted: boolean },
  chime: () => void,
) {
  const header = document.createElement('header'),
    bar = document.createElement('nav');
  header.className = 'farm-header';
  bar.className = 'farm-tools';
  bar.setAttribute('aria-label', 'World controls');
  const dialog = panelManager(shell);
  const name = control(map.name, '', () => act('map'));
  name.title = 'Focus the active map · 1';
  const objective = line(''),
    scale = line(''),
    prompt = line('');
  prompt.className = 'farm-prompt';
  prompt.setAttribute('role', 'status');
  const clock = document.createElement('time');
  clock.title = 'Local time';
  clock.setAttribute('aria-label', 'Local time');
  header.append(name, objective, clock, scale);
  const fold = control('Hide HUD', '', () => {
    const closed = shell.classList.toggle('folded');
    fold.textContent = closed ? 'Show HUD' : 'Hide HUD';
    fold.prepend(toolIcon('panel'));
    fold.setAttribute('aria-expanded', String(!closed));
  });
  fold.setAttribute('aria-expanded', 'true');
  const button = (label: string, action: HudAction, hint: string) => {
    const b = control(label, '', () => act(action));
    b.title = hint;
    return b;
  };
  let current: Site | undefined;
  function description(s: Site) {
    const p = profile();
    const field = p.fields.find((t) => t.plot === s.id);
    if (field) {
      const crop = field.cropId ? cropName(field.cropId) : '';
      return (
        s.name +
        ' · ' +
        {
          empty:
            field.building === 'orchard'
              ? 'Plant an apple tree'
              : p.plots > 1
                ? 'Choose seeds'
                : 'Plant carrots · Free',
          growing: crop + (field.watered ? ' growing · Watered' : ' · Water +10%'),
          ripe: 'Harvest ' + crop,
          output_blocked: 'Collect pending goods',
        }[field.kind]
      );
    }
    const unit = p.production.units.find((u) => u.site === s.id);
    if (unit) return (unit.pen ? 'Chicken coop' : 'Juicer') + ' · ' + unit.state;
    if (s.type === 'plot') {
      if (p.owned.includes(s.id)) return s.name + ' · Owned land';
      const source = frontier(map, p.owned).get(s.id);
      const prior = map.sites.find((t) => t.id === source);
      const neighbor = map.links.find((edge) => edge.includes(s.id))?.find((k) => k !== s.id);
      return (
        s.name +
        (prior
          ? ' · From ' + prior.name + ' · ' + units(p.land, 'coin')
          : ' · Locked · Own a linked plot such as ' +
            map.sites.find((t) => t.id === neighbor)?.name +
            ' first')
      );
    }
    if (s.id === 'mega' || s.id === 'crane') return 'Mega Crop · Inspect the pedestal';
    if (s.id === 'seed') return 'Seed kiosk · Chests & discovery';
    if (s.id === 'equipment') return 'Automation · Tools and policies';
    if (s.id === 'animal') return 'Animal Shop · Pens and feed';
    if (s.id.includes('.shelf.')) return s.name + ' · Manage displays and stock';
    if (s.id.includes('.checkout.')) return 'Checkout · Manage employees';
    if (s.id === 'store')
      return (
        s.name + ' · ' + (p.stock ? 'Stock ' + units(p.stock, 'carrot') : 'On shelf: ' + number(p.shelf))
      );
    if (s.id === 'warehouse')
      return 'Warehouse · ' + number(p.used) + ' / ' + number(p.capacity) + ' spaces used';
    if (s.id === 'gate') return 'South gate · Terraces open at Grand Opening';
    return s.name + ' · Reserved service lot';
  }
  const interact = button('Interact · E', 'interact', 'Walk to the selected site and recheck it');
  function select(s?: Site, message?: string) {
    current = s;
    const text = message ?? (s ? description(s) : 'WASD  Move    ·    Click  Walk    ·    Wheel  Zoom');
    if (prompt.textContent !== text) prompt.textContent = text;
    prompt.classList.toggle('context', !!s || !!message);
    interact.disabled = !s;
  }
  const panels = familyPanels(
    dialog,
    map,
    profile,
    write,
    (value) => act('command', value),
    (id) => act('focus', id),
    () => inventory.click(),
    options,
    preset === 'Low',
    chime,
    () => act('recap'),
  );
  const business = control(
    profile().stage === 'family' ? 'Grand Opening' : 'Business overview',
    '',
    panels.business,
  );
  business.className = 'business-link';
  if (profile().stage === 'growing') {
    name.remove();
    const tabs = document.createElement('nav');
    tabs.className = 'district-tabs';
    tabs.setAttribute('aria-label', 'Districts');
    for (const [key, label] of [
      ['market', '1 Market'],
      ['farm_home', '2 Mixed Farm'],
    ] as const) {
      const tab = control(label, '', () => act('switch', key));
      tab.setAttribute('aria-current', String(map.id === key));
      tabs.append(tab);
    }
    header.append(tabs);
  }
  header.append(business);
  const build = control('Build & land', '', panels.build);
  let refreshInventory: (() => void) | undefined;
  const inventory = control('Inventory', '', () => {
    const panel = inventoryPanel(profile, write, (qty, sku) => {
      dialog.modal.close();
      if (sku === 'carrot') stock(qty);
      else panels.submit({ type: 'StockShelf', targetId: profile().storeId, payload: { sku, qty } });
    });
    refreshInventory = panel.update;
    dialog.modal.classList.remove('family-manager');
    dialog.open('Inventory', [
      control('Store · Tier ' + profile().tier, '', panels.shop),
      control('Manage warehouse', '', panels.storage),
      ...panel.content,
      control('Open collection', '', panels.collection),
      control('Mystery Truck · View stock', '', panels.truck),
    ]);
  });
  dialog.modal.addEventListener('close', () => {
    refreshInventory = undefined;
  });
  let hideHints = false;
  try {
    hideHints = localStorage.getItem(hintKey) === 'off';
  } catch {
    /* optional */
  }
  const settings = control('Settings', '', () => {
    const presets = ['Low', 'Medium', 'High', 'Ultra'];
    const skies = ['Day', 'Dusk', 'Night', 'Dawn', 'Rain'];
    const toggle = control('Graphics · ' + preset, '', () => {
      dialog.modal.close();
      act('quality', presets[(presets.indexOf(preset) + 1) % presets.length]);
    });
    dialog.open('Settings', [
      toggle,
      control('Light · ' + sky, '', () => {
        dialog.modal.close();
        act('quality', 'sky:' + skies[(skies.indexOf(sky) + 1) % skies.length]);
      }),
      control('Sound · ' + (options.muted ? 'Off' : 'On'), '', () => {
        options.muted = !options.muted;
        persist();
        dialog.modal.close();
      }),
      control('Customers · ' + (options.limit || 'Off'), '', () => {
        options.limit = options.limit === 16 ? 8 : options.limit === 8 ? 0 : 16;
        persist();
        dialog.modal.close();
      }),
      control('Effects · ' + (options.effects ? 'On' : 'Off'), '', () => {
        options.effects = !options.effects;
        persist();
        dialog.modal.close();
      }),
      control(hideHints ? 'Show tutorial' : 'Skip tutorial', '', () => {
        hideHints = !hideHints;
        try {
          localStorage.setItem(hintKey, hideHints ? 'off' : 'on');
        } catch {
          /* session only */
        }
        dialog.modal.close();
      }),
      line(
        'Click the map or press Tab to focus it. Walk with WASD or click a destination. E walks to the selected place and interacts. Esc cancels the route.',
      ),
      line(
        'Wheel to zoom. Drag the middle button to pan. Fit Map shows all land. Detail returns to your selection. Follow tracks your steps.',
      ),
      line(
        'High and Ultra preview the slice lighting and river. Advanced weather and reflections are still in development.',
      ),
      line(
        profile().stage === 'family'
          ? 'Keyboard shortcut 1 returns to Family Farm. Reduced motion follows your system settings.'
          : '1 Market · 2 Mixed Farm · Reduced motion follows your system settings.',
      ),
    ]);
  });
  bar.append(
    button('Fit Map', 'fit', 'Show the whole district'),
    button('Detail', 'detail', 'Return to your last detail scale'),
    button('Follow', 'follow', 'Center the camera on the player'),
    interact,
    control(profile().stage === 'family' ? 'Watch stall' : 'Watch store', '', () => act('watch', 'store')),
    inventory,
    build,
    control('Seed chests', '', panels.seeds),
    settings,
    fold,
  );
  const symbols = [
    'map',
    'lens',
    'target',
    'hand',
    'stall',
    'bag',
    'hammer',
    'chest',
    'gear',
    'panel',
  ] as const;
  Array.from(bar.children).forEach((b, k) => b.prepend(toolIcon(symbols[k]!)));
  shell.append(header, panels.dock, bar, prompt);
  let previousMinute = -1;
  function update(z: number) {
    const p = profile();
    panels.update();
    if (dialog.modal.open && !dialog.modal.classList.contains('family-manager')) refreshInventory?.();
    const minute = Math.floor(p.utc / 60000);
    if (minute !== previousMinute) {
      previousMinute = minute;
      const t = new Date(p.utc);
      clock.textContent =
        String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0');
      clock.dateTime = clock.textContent;
    }
    if (!write() && shell.classList.contains('folded')) fold.click();
    business.hidden = p.tier < 3;
    const goal = hideHints ? 'Wallet' : (p.business.market?.bottleneck ?? p.tutorial.goal);
    const text = goal;
    if (objective.textContent !== text) objective.textContent = text;
    const zoom = Math.round(z * 100) + '%';
    if (scale.textContent !== zoom) scale.textContent = zoom;
  }
  return {
    select,
    update,
    refresh() {
      select(current);
    },
    manage: panels.manage,
    seeds: panels.seeds,
    inventory: () => inventory.click(),
    get modal() {
      return dialog.modal;
    },
    dispose() {
      for (const parent of [dialog.modal, header, panels.dock, bar]) {
        parent.querySelectorAll('button').forEach((b) => {
          b.onclick = null;
        });
      }
      dialog.dispose();
      shell.classList.remove('folded');
      header.remove();
      panels.dock.remove();
      bar.remove();
      prompt.remove();
    },
  };
}
