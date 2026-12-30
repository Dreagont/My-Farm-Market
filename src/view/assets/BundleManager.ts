import { ImageSource, Rectangle, Texture } from 'pixi.js';

type Sheet = {
  frames: Record<string, { frame: { x: number; y: number; w: number; h: number } }>;
  animations: Record<string, string[]>;
  meta: { image: string };
};
const base = import.meta.env.BASE_URL + 'assets/';
async function json<T>(url: string): Promise<T> {
  const response = await fetch(base + url);
  if (!response.ok) throw Error('Asset request unsuccessful');
  return response.json() as Promise<T>;
}
async function load(url: string) {
  const data = await json<Sheet>(url);
  const image = new Image();
  image.src = base + 'atlases/' + data.meta.image;
  await image.decode();
  const source = new ImageSource({ resource: image, scaleMode: 'nearest', autoGenerateMipmaps: false });
  const textures = new Map<string, Texture>();
  try {
    for (const [
      name,
      {
        frame: { x, y, w, h },
      },
    ] of Object.entries(data.frames)) {
      if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > source.width || y + h > source.height)
        throw Error('Invalid atlas frame');
      textures.set(name, new Texture({ source, frame: new Rectangle(x, y, w, h) }));
    }
  } catch (error) {
    source.destroy();
    throw error;
  }
  return {
    bytes: source.width * source.height * 4,
    textures,
    animations: data.animations,
    dispose() {
      for (const t of textures.values()) t.destroy(false);
      source.destroy();
    },
  };
}
export class Leases<T extends { dispose(): void }> {
  private cache = new Map<string, { refs: number; promise: Promise<T> }>();
  constructor(private readonly loader: (group: string) => Promise<T>) {}
  get counters() {
    return Object.fromEntries([...this.cache].map(([k, v]) => [k, v.refs]));
  }
  async acquire(group: string) {
    let entry = this.cache.get(group);
    if (!entry) {
      entry = { refs: 0, promise: this.loader(group) };
      this.cache.set(group, entry);
    }
    entry.refs++;
    try {
      const resource = await entry.promise;
      let released = false;
      return {
        resource,
        release: () => {
          if (released) return;
          released = true;
          if (--entry.refs === 0) {
            this.cache.delete(group);
            resource.dispose();
          }
        },
      };
    } catch (error) {
      if (--entry.refs === 0) this.cache.delete(group);
      throw error;
    }
  }
}

export type Bundle = Awaited<ReturnType<BundleManager['open']>>;
export type Lookup = (name: string, index?: number) => Texture;
export class BundleManager {
  static async create() {
    const manifest = await json<{ bundles: Record<string, string> }>('manifest.json');
    return new BundleManager((group) => load(manifest.bundles[group]!));
  }
  private readonly leases: Leases<Awaited<ReturnType<typeof load>>>;
  constructor(loader: typeof load) {
    this.leases = new Leases(loader);
  }
  get counters() {
    return this.leases.counters;
  }
  async open(surface: string, districts = false) {
    const results = await Promise.allSettled(
      [
        'shared.core',
        'fx.river',
        'content.crops',
        surface,
        ...(districts ? [surface === 'map.market' ? 'map.home' : 'map.market'] : []),
      ].map((k) => this.leases.acquire(k)),
    );
    const acquired = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []));
    const release = () => acquired.forEach((a) => a.release());
    if (acquired.length !== results.length) {
      release();
      throw Error('Incomplete atlas set');
    }
    const texture: Lookup = (name, index = 0) => {
      for (const a of acquired) {
        const t = a.resource.textures.get(name + '#' + index);
        if (t) return t;
      }
      throw Error('Missing sprite ' + name);
    };
    function animation(id: string, state: string, index: number) {
      for (const a of acquired) {
        const frames = a.resource.animations[id + '.' + state];
        const key = frames?.[index % frames.length];
        if (key) {
          const t = a.resource.textures.get(key);
          if (t) return t;
        }
      }
      throw Error('Missing pose ' + state);
    }
    return { texture, animation, release, bytes: acquired.reduce((sum, a) => sum + a.resource.bytes, 0) };
  }
}
