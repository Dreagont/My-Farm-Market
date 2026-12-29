export type BootPhase = 'loading' | 'ready' | 'error';

export interface BootScreen {
  readonly canvasHost: HTMLElement;
  setLoading(message: string): void;
  setReady(): void;
  setError(message: string): void;
  destroy(): void;
}

/** The boot screen describes actual loading state; it never mutates game state. */
export function createBootScreen(root: HTMLElement, buildId: string, onRetry: () => void): BootScreen {
  const shell = document.createElement('main');
  shell.className = 'boot-shell';
  shell.innerHTML = `
    <header class="boot-header">
      <a class="wordmark" href="${import.meta.env.BASE_URL}" aria-label="My Farm Market — bản demo tham khảo">
        <span class="wordmark-mark" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>MY FARM <strong>MARKET</strong></span>
      </a>
      <span class="preview-label">PREVIEW V3</span>
    </header>
    <section class="boot-main" aria-labelledby="boot-title">
      <div class="boot-intro">
        <p class="eyebrow">TỪ MỘT HẠT GIỐNG NHỎ</p>
        <h1 id="boot-title">Một nông trại.<br><span>Cả một hành trình.</span></h1>
        <p class="boot-description">Gieo trồng, chăm sóc và xây dựng cửa hàng của riêng bạn.</p>
        <div class="boot-card">
          <div class="boot-status-line">
            <span class="status-symbol" aria-hidden="true"></span>
            <h2 data-testid="boot-status" data-state="loading" role="status" aria-live="polite">Đang chuẩn bị…</h2>
          </div>
          <p class="boot-detail">Đang tải tài nguyên khởi động.</p>
          <div class="boot-progress" aria-hidden="true"><span></span></div>
          <button class="boot-retry" data-testid="boot-retry" type="button" hidden>Thử lại</button>
          <p class="boot-scope" hidden>Đây là bản kiểm tra nền tảng V3. Vòng chơi nông trại sẽ được nối ở các phase tiếp theo.</p>
        </div>
        <a class="demo-link" href="${import.meta.env.BASE_URL}">Mở bản demo tham khảo <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" /></svg></a>
      </div>
      <aside class="boot-art" aria-label="Biểu tượng hạt giống của My Farm Market">
        <div class="boot-canvas-host"></div>
        <div class="art-caption"><span class="caption-line"></span><p>BẮT ĐẦU NHỎ.<br><strong>VUN TRỒNG MỖI NGÀY.</strong></p></div>
      </aside>
    </section>
    <footer class="boot-footer"><span>MY FARM MARKET <span class="footer-dot" aria-hidden="true">·</span> WEB 2D</span><span class="build-label">Build <code data-testid="build-id"></code></span></footer>
  `;
  root.replaceChildren(shell);
  const status = shell.querySelector<HTMLElement>('[data-testid="boot-status"]');
  const detail = shell.querySelector<HTMLElement>('.boot-detail');
  const scope = shell.querySelector<HTMLElement>('.boot-scope');
  const retry = shell.querySelector<HTMLButtonElement>('.boot-retry');
  const canvasHost = shell.querySelector<HTMLElement>('.boot-canvas-host');
  const build = shell.querySelector<HTMLElement>('[data-testid="build-id"]');
  if (!status || !detail || !scope || !retry || !canvasHost || !build) {
    throw new Error('Boot screen could not be created.');
  }
  build.textContent = buildId;
  retry.addEventListener('click', onRetry);

  function setPhase(phase: BootPhase, title: string, message: string): void {
    shell.dataset['phase'] = phase;
    status!.dataset['state'] = phase;
    status!.textContent = title;
    detail!.textContent = message;
    retry!.hidden = phase !== 'error';
    scope!.hidden = phase !== 'ready';
  }

  return {
    canvasHost,
    setLoading(message) { setPhase('loading', 'Đang chuẩn bị…', message); },
    setReady() { setPhase('ready', 'Nền tảng đã sẵn sàng', 'Tài nguyên và bộ hiển thị đã tải thành công.'); },
    setError(message) {
      setPhase('error', 'Chưa thể mở bản xem trước', message);
      retry.focus({ preventScroll: true });
    },
    destroy() {
      retry.removeEventListener('click', onRetry);
      shell.remove();
    },
  };
}
