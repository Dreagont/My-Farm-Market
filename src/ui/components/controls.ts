export const number = (value: number | bigint) => value.toLocaleString('en-US');
export const units = (value: number | bigint, label: string) =>
  number(value) + ' ' + label + (value === 1 || value === 1n ? '' : 's');

export function control(label: string, action: string, callback: () => void, enabled = true, primary = false) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.dataset.action = action;
  b.disabled = !enabled;
  b.className = primary ? 'primary' : '';
  b.onclick = callback;
  return b;
}
