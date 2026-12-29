import { hintKey } from './profileScope';
import { inventoryPanel } from './InventoryPanel';
import { control, units, number } from './components/controls';
import { panelManager } from './PanelManager';
import type { farm } from '../sim/queries';
import type { District, Site } from '../content/world';
import { frontier } from '../content/world';

export type Farm = ReturnType<typeof farm>;
export type HudAction = 'fit' | 'detail' | 'follow' | 'interact' | 'quality' | 'watch' | 'focus' | 'map';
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
  enabled: () => boolean,
  write: () => boolean,
  stock: (qty: string) => void,
  options: { limit: 0 | 8 | 16; effects: boolean },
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
  header.append(name, objective, scale);
  const button = (label: string, action: HudAction, hint: string) => {
    const b = control(label, '', () => act(action));
    b.title = hint;
    return b;
  };
  let current: Site | undefined;
  function description(s: Site) {
    const p = profile();
    if (s.id === p.fieldPlot)
      return (
        s.name +
        ' · ' +
        {
          empty: 'Plant carrots · Free',
          growing: 'Carrots growing',
          ripe: 'Harvest carrots',
          output_blocked: 'Collect pending goods',
        }[p.kind]
      );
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
    if (s.id === 'store')
      return (
        s.name + ' · ' + (p.stock ? 'Stock ' + units(p.stock, 'carrot') : 'On shelf: ' + number(p.shelf))
      );
    if (s.id === 'warehouse') return 'Warehouse · ' + units(p.available, 'carrot') + ' available';
    if (s.id === 'gate') return 'South gate · Terraces open at Grand Opening';
    return s.name + ' · Reserved service lot';
  }
  const interact = button('Interact · E', 'interact', 'Walk to the selected site and recheck it');
  function select(s?: Site, message?: string) {
    current = s;
    const text = message ?? (s ? description(s) : 'Click to walk · WASD to move · Middle drag to pan');
    if (prompt.textContent !== text) prompt.textContent = text;
    interact.disabled = !s;
  }
  const build = control('Build & land', '', () => {
    const sites = map.sites.filter((s) => s.type !== 'tree' && s.type !== 'fixture');
    dialog.open('Land & services', [
      line(
        'Gold coins mark plots linked to your land. Choose a place to inspect it. The southern terraces and river gardens open at Grand Opening.',
      ),
      ...sites.map((s) =>
        control(description(s), '', () => {
          dialog.modal.close();
          act('focus', s.id);
        }),
      ),
    ]);
  });
  let refreshInventory: (() => void) | undefined;
  const inventory = control('Inventory', '', () => {
    const panel = inventoryPanel(profile, write, (qty) => {
      dialog.modal.close();
      stock(qty);
    });
    refreshInventory = panel.update;
    dialog.open('Inventory', panel.content);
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
    const toggle = control('Graphics · ' + (enabled() ? 'Medium' : 'Low'), '', () => {
      dialog.modal.close();
      act('quality');
    });
    dialog.open('Settings', [
      toggle,
      control('Customers · ' + (options.limit || 'Off'), '', () => {
        options.limit = options.limit === 16 ? 8 : options.limit === 8 ? 0 : 16;
        dialog.modal.close();
      }),
      control('Effects · ' + (options.effects ? 'On' : 'Off'), '', () => {
        options.effects = !options.effects;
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
      line('Keyboard shortcut 1 returns to Family Farm. Reduced motion follows your system settings.'),
    ]);
  });
  bar.append(
    button('Fit Map', 'fit', 'Show the whole district'),
    button('Detail', 'detail', 'Return to your last detail scale'),
    button('Follow', 'follow', 'Center the camera on the player'),
    interact,
    control('Watch stall', '', () => act('watch', 'store')),
    inventory,
    build,
    settings,
  );
  shell.append(header, bar, prompt);
  function update(z: number) {
    const p = profile();
    if (dialog.modal.open) refreshInventory?.();
    const goal = hideHints ? 'Wallet' : p.tutorial.goal;
    const text = goal + '  ·  ' + (p.coins.length < 15 ? p.coins + ' coins' : 'See inventory for balance');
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
    inventory: () => inventory.click(),
    get modal() {
      return dialog.modal;
    },
    dispose() {
      dialog.dispose();
      header.remove();
      bar.remove();
      prompt.remove();
    },
  };
}
