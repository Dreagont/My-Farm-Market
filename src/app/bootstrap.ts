import type { Study, Crop } from '../view/renderer/WorldPipeline';
import { mountProfile } from './profile';
import { createBootScreen } from '../ui/BootScreen';
import type { PreviewRenderer } from '../view/createPreviewRenderer';

export interface BootHandle {
  retry(): Promise<void>;
  dispose(): void;
}

const activeBoots = new WeakMap<HTMLElement, BootHandle>();

function readManifest(value: unknown): void {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('version' in value) ||
    value.version !== 1 ||
    !('title' in value) ||
    value.title !== 'My Farm Market'
  ) {
    throw new Error('BOOT_MANIFEST_INVALID');
  }
}

/** Mounts one shell and at most one renderer. Retry affects presentation only. */
export async function bootstrap(
  root: HTMLElement = document.getElementById('app') ?? document.body,
): Promise<BootHandle> {
  const existing = activeBoots.get(root);
  if (existing) return existing;

  let disposeProfile: (() => void) | undefined;
  let renderer: PreviewRenderer | undefined;
  let controller: AbortController | undefined;
  let disposed = false;
  let loading = false;
  let generation = 0;
  const screen = createBootScreen(root, __BUILD_ID__, () => {
    void run();
  });

  const retry = root.querySelector<HTMLButtonElement>('#retry-graphics')!;
  const note = root.querySelector<HTMLElement>('.scene-note')!;
  const controls = root.querySelector<HTMLElement>('.study-controls')!;
  const select = (id: string) => controls.querySelector<HTMLSelectElement>('#' + id)!;
  const settings = (): Study => ({
    walk: select('pose').value === 'Walk',
    sky: select('sky').value as Study['sky'],
    medium: select('quality').value === 'Medium',
    surface: select('surface').value as Study['surface'],
    post: select('bloom').value === 'On',
  });
  try {
    if (localStorage.getItem('mfm.preview.quality') === 'Low') select('quality').value = 'Low';
  } catch {
    /* Storage unavailable. */
  }
  let projected: Crop = 'study',
    request = 0;
  function status(message: string, show: boolean, paused = false) {
    note.textContent = message;
    retry.hidden = !show;
    if (paused) controls.inert = true;
  }
  function camera() {
    const zoom = Number(select('zoom').value);
    const limit = Math.max(0, 160 * (zoom - 1));
    const offset = (select('view').value === 'Bridge' && zoom > 1 ? -80 * zoom : 0) + Number(pan.value);
    renderer?.camera(zoom, Math.max(-limit, Math.min(limit, offset)));
  }
  const pan = controls.querySelector<HTMLInputElement>('#pan')!;
  pan.oninput = camera;
  async function graphics() {
    const token = ++request;
    retry.hidden = true;
    controls.inert = true;
    const old = renderer;
    const { createPreviewRenderer } = await import('../view/createPreviewRenderer');
    if (disposed || token !== request) return;
    const next = await createPreviewRenderer(screen.canvasHost, settings(), status, () => void recover());
    if (disposed || token !== request) {
      next.dispose();
      return;
    }
    old?.dispose();
    renderer = next;
    next.update(projected);
    camera();
  }
  async function recover() {
    try {
      await graphics();
    } catch {
      status(
        'Could not restore graphics. Check WebGL and your connection. Your farm is still available.',
        true,
      );
    } finally {
      controls.inert = false;
    }
  }
  retry.onclick = () => void recover();
  controls.onchange = async (event) => {
    if (event.target === pan || event.target === select('zoom') || event.target === select('view')) {
      camera();
      return;
    }
    if (!renderer) return;
    if (event.target === select('quality')) {
      try {
        localStorage.setItem('mfm.preview.quality', select('quality').value);
      } catch {
        /* Temporary preference. */
      }
    }
    const token = ++request;
    status('Loading scene…', false);
    try {
      await renderer.configure(settings());
    } catch {
      if (token === request) status('Could not load this sample. The previous scene is still active.', true);
    }
  };

  async function run(): Promise<void> {
    if (disposed || loading) return;
    loading = true;
    const current = ++generation;
    controller?.abort();
    controller = new AbortController();
    disposeProfile?.();
    disposeProfile = undefined;
    renderer?.dispose();
    renderer = undefined;
    screen.setLoading('Loading farm assets.');

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}boot/manifest.json`, {
        signal: controller.signal,
        cache: 'no-cache',
      });
      if (!response.ok) throw new Error('BOOT_MANIFEST_UNAVAILABLE');
      readManifest(await response.json());
      if (disposed || current !== generation) return;
      screen.setLoading('Preparing the river scene.');
      await recover();
      if (disposed || current !== generation) return;
      screen.setReady();
      const card = root.querySelector<HTMLElement>('.boot-card')!;
      try {
        const close = await mountProfile(card, (kind) => {
          projected = kind;
          renderer?.update(kind);
        });
        if (disposed || current !== generation) close();
        else disposeProfile = close;
      } catch {
        screen.setError('Allow browser storage and try again.');
      }
    } catch (error) {
      if (disposed || current !== generation) return;
      const isManifestFailure = error instanceof Error && error.message.startsWith('BOOT_MANIFEST');
      screen.setError(
        isManifestFailure
          ? 'Check your connection and retry loading the farm assets.'
          : 'Check your connection and enable WebGL, then retry.',
      );
    } finally {
      if (current === generation) loading = false;
    }
  }

  const handle: BootHandle = {
    retry: run,
    dispose() {
      if (disposed) return;
      disposed = true;
      ++generation;
      controller?.abort();
      disposeProfile?.();
      disposeProfile = undefined;
      renderer?.dispose();
      screen.destroy();
      activeBoots.delete(root);
    },
  };
  activeBoots.set(root, handle);
  await run();
  return handle;
}
