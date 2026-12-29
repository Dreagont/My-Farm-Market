import type { summary } from '../sim/queries';
export type Profile = ReturnType<typeof summary>;
export function describe(p: Profile) {
  return (
    p.name +
    ' · ' +
    p.coins +
    (p.coins === '1' ? ' coin · Rank ' : ' coins · Rank ') +
    p.rank.toLocaleString('en-US') +
    ' · ' +
    new Date(p.utc).toLocaleString('en-US')
  );
}
export function download(text: string, name: string) {
  const slug = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  link.download = 'my-farm-market_' + slug + '_' + new Date().toISOString().slice(0, 10) + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
