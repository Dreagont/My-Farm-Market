import { mountProfile } from './profile';
import { createBootScreen } from '../ui/BootScreen';
import { createPreviewRenderer, type PreviewRenderer } from '../view/createPreviewRenderer';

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
    screen.setLoading('Đang tải tài nguyên khởi động.');
    let next: PreviewRenderer | undefined;
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}boot/manifest.json`, {
        signal: controller.signal,
        cache: 'no-cache',
      });
      if (!response.ok) throw new Error('BOOT_MANIFEST_UNAVAILABLE');
      readManifest(await response.json());
      if (disposed || current !== generation) return;
      screen.setLoading('Đang khởi động bộ hiển thị.');
      next = await createPreviewRenderer(screen.canvasHost);
      if (disposed || current !== generation) {
        next.dispose();
        return;
      }
      renderer = next;
      screen.setReady();
      const card = root.querySelector<HTMLElement>('.boot-card')!;
      try {
        const close = await mountProfile(card);
        if (disposed || current !== generation) close();
        else disposeProfile = close;
      } catch {
        screen.setError('Không thể mở bộ nhớ. Kiểm tra quyền lưu trữ rồi thử lại.');
      }
    } catch (error) {
      next?.dispose();
      if (disposed || current !== generation) return;
      const isManifestFailure = error instanceof Error && error.message.startsWith('BOOT_MANIFEST');
      screen.setError(
        isManifestFailure
          ? 'Tài nguyên khởi động chưa tải được. Kiểm tra kết nối rồi thử lại.'
          : 'Không thể tải tài nguyên hoặc khởi động đồ họa. Kiểm tra kết nối và WebGL rồi thử lại.',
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
