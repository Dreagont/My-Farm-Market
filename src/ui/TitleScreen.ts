import { describe, type Profile } from './SavePanel';
import type { farm } from '../sim/queries';

export interface TitleModel {
  profile: ReturnType<typeof farm> | undefined;
  preview: Profile | undefined;
  backups: Profile[];
  recovery: boolean;
  damaged: boolean;
  writer: boolean;
  blocked: boolean;
  incompatible: boolean;
  screen: 'home' | 'new' | 'play' | 'preview';
  compact: boolean;
  message: string;
  warning: string;
}
export function titleScreen(root: HTMLElement, send: (action: string, input?: File | string) => void) {
  const panel = document.createElement('section');
  panel.className = 'farm-panel';
  panel.setAttribute('aria-label', 'Hồ sơ nông trại');
  root.append(panel);
  const node = (tag: string, text: string, cls = '') => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    panel.append(el);
    return el;
  };
  let last = '';
  function draw(m: TitleModel) {
    const signature = JSON.stringify(
      m.screen === 'play' ? { ...m, profile: { ...m.profile, utc: 0 } } : m,
      (_, v: unknown) => (typeof v === 'bigint' ? String(v) : v),
    );
    if (signature === last) return;
    last = signature;
    const focus =
      document.activeElement instanceof HTMLElement ? document.activeElement.dataset.action : undefined;
    const typed = panel.querySelector<HTMLInputElement>('input[type=text]')?.value;
    panel.replaceChildren();
    const p = m.profile,
      write = m.writer && !m.blocked && !m.incompatible;
    function button(label: string, action: string, enabled = true, primary = false, callback?: () => void) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.dataset.action = action;
      b.disabled = !enabled;
      b.className = primary ? 'primary' : '';
      b.onclick = callback ?? (() => send(action));
      panel.append(b);
    }
    function back() {
      button('Quay lại', 'back');
    }
    if (m.warning) node('p', m.warning, 'warning').setAttribute('role', 'alert');
    if (m.message) node('p', m.message, 'notice').setAttribute('role', 'status');
    if (m.blocked) button('Thử lưu lại', 'retry', true, true);
    if (!m.writer) {
      node('p', 'Chỉ xem · Quyền ghi đang ở tab khác.', 'warning');
      button('Chơi ở tab này', 'claim');
      button('Đọc lại', 'refresh');
    }
    if (m.screen === 'new' && write) {
      const label = node('label', 'Tên nông trại');
      const name = document.createElement('input');
      name.type = 'text';
      name.maxLength = 64;
      name.value = typed ?? 'Nông trại của tôi';
      name.dataset.action = 'name';
      label.append(name);
      if (p || m.recovery)
        node('p', 'Tạo mới sẽ thay toàn bộ hồ sơ trên máy. Bạn có thể xuất tệp trước.', 'warning');
      button('Xác nhận tạo', 'create', true, true, () => send('create', name.value));
      back();
      name.onkeydown = (e) => {
        if (e.key === 'Enter') send('create', name.value);
      };
    } else if (m.screen === 'preview' && m.preview && write) {
      node('h2', 'Xem trước · Phiên bản 1');
      node('p', describe(m.preview), 'amount');
      if (p) node('p', 'Sẽ thay thế ' + describe(p) + '. Cài đặt máy được giữ nguyên.');
      else node('p', 'Chỉ thay hồ sơ sau khi xác nhận.');
      button('Xác nhận nhập', 'confirm', true, true);
      back();
    } else if (m.screen === 'play' && p) {
      node('h2', p.name);
      node('p', p.coins + ' xu · ' + p.plots + ' ô đất · Hạng ' + p.rank, 'amount');
      node('p', 'Hàng có sẵn ' + p.available + ' · Trên kệ: ' + p.shelf + ' · Đã bán: ' + p.sold);
      if (p.protected) node('p', 'Mẫu được bảo vệ: ' + p.protected);
      if (p.kind === 'empty')
        button(
          'Gieo cà rốt · ' + (p.price ? p.price + ' xu' : 'Miễn phí'),
          'plant',
          write && p.canPlant,
          !p.stock,
        );
      if (p.kind === 'growing') node('p', 'Cà rốt chín sau ' + p.seconds + ' giây.');
      if (p.kind === 'ripe') button('Thu hoạch', 'harvest', write, true);
      if (p.kind === 'output_blocked') button('Nhận hàng chờ', 'pending', write);
      if (p.stock) button('Bày lên kệ · ' + p.stock, 'stock', write, true);
      if (p.shelf) node('p', 'Quầy đang phục vụ khách.');
      if (p.sold && p.plots === 1) button('Mua ô đất · ' + p.land + ' xu', 'buy', write && p.canBuy);
      button('Về tiêu đề', 'back');
    } else {
      if (m.recovery) node('h2', 'Khôi phục hồ sơ');
      if (p) node('p', describe(p), 'amount');
      if (!p && !m.recovery) node('p', 'Lưu trên trình duyệt này. Hãy xuất tệp khi chuyển máy.');
      if (p) button('Tiếp tục', 'continue', !m.blocked, true);
      button('Farm mới', 'new', write, !p && !m.recovery);
      if (write) {
        const file = document.createElement('input');
        file.type = 'file';
        file.accept = '.json,application/json';
        file.hidden = true;
        file.onchange = () => {
          const f = file.files?.[0];
          if (f) send('file', f);
          file.value = '';
        };
        panel.append(file);
        button('Nhập tệp', 'file', true, false, () => file.click());
        for (const [i, save] of m.backups.entries()) button('Khôi phục · ' + describe(save), 'restore-' + i);
        if (p) button(m.compact ? 'Hiện mô tả' : 'Thu gọn mô tả', 'compact');
      }
    }
    if (p) button('Sao lưu', 'export');
    if (m.damaged) button('Xuất dữ liệu lỗi', 'damaged');
    if (focus) {
      const next =
        panel.querySelector<HTMLElement>('[data-action="' + CSS.escape(focus) + '"]') ??
        panel.querySelector<HTMLElement>('input[type=text],button:enabled');
      next?.focus({ preventScroll: true });
    }
  }
  panel.onkeydown = (e) => {
    if (e.key === 'Escape') send('back');
  };
  return { draw, dispose: () => panel.remove() };
}
