import { releaseEntry } from './profileScope';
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
      <a class="wordmark" href="${import.meta.env.BASE_URL}demo.html" aria-label="My Farm Market — original demo">
        <span class="wordmark-mark" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>MY FARM <strong>MARKET</strong></span>
      </a>
      <span class="preview-label">${releaseEntry ? 'V3' : 'PREVIEW V3'}</span>
    </header>
    <section class="boot-main" aria-labelledby="boot-title">
      <div class="boot-intro">
        <p class="eyebrow">FAMILY FARM</p>
        <h1 id="boot-title">My Farm <span>Market</span></h1>
        <p class="boot-description">Plant your first carrots and stock your roadside stall.</p>
        <div class="boot-card">
          <div class="boot-status-line">
            <span class="status-symbol" aria-hidden="true"></span>
            <h2 data-testid="boot-status" data-state="loading" role="status" aria-live="polite">Getting ready…</h2>
          </div>
          <p class="boot-detail">Loading farm assets.</p>
          <div class="boot-progress" aria-hidden="true"><span></span></div>
          <button class="boot-retry" data-testid="boot-retry" type="button" hidden>Retry</button>
          <p class="boot-scope" hidden>${releaseEntry ? 'Release build' : 'Preview build'}</p>
        </div>
        <p class="transfer-note">${releaseEntry ? 'Returning from Preview? Export your save there, then choose Import save here.' : 'Use Export save to take your farm to the main game.'} <a href="${import.meta.env.BASE_URL}${releaseEntry ? 'preview/' : ''}">${releaseEntry ? 'Open Preview' : 'Open main game'}</a></p>
        <a class="demo-link" href="${import.meta.env.BASE_URL}demo.html">Open original demo <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" /></svg></a>
      </div>
      <aside class="boot-art" aria-label="River scene study">
        <div class="boot-canvas-host"></div>
        <div class="scene-options">
          <details><summary>River study · Display settings</summary>
            <div class="study-controls">
              <label>Light<select id="sky"><option>Day</option><option>Dusk</option><option>Night</option><option>Dawn</option><option>Rain</option></select></label>
              <label>Graphics<select id="quality"><option>Medium</option><option>Low</option><option>High</option><option>Ultra</option></select></label>
              <label>Material sample<select id="surface"><option value="map.home">Garden</option><option value="map.market">Shop floor</option><option value="map.ranch">Pasture</option></select></label>
              <label>Bloom<select id="bloom"><option>On</option><option>Off</option></select></label>
              <label>Zoom<select id="zoom"><option>0.5</option><option selected>1</option><option>2</option><option>3</option><option>4</option></select></label>
              <label>View<select id="view"><option>Center</option><option>Bridge</option></select></label>
              <label>Avatar<select id="pose"><option>Idle</option><option>Walk</option></select></label>
              <label>Fine pan<input type="range" min="-16" max="16" value="0" id="pan" /></label>
            </div>
          </details>
          <span class="scene-note" role="status"></span>
          <button id="retry-graphics" type="button" hidden>Retry graphics</button>
        </div>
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
    setLoading(message) {
      setPhase('loading', 'Getting ready…', message);
    },
    setReady() {
      setPhase('ready', 'Ready', 'Graphics loaded.');
    },
    setError(message) {
      setPhase('error', releaseEntry ? 'Could not open game' : 'Could not open preview', message);
      retry.focus({ preventScroll: true });
    },
    destroy() {
      retry.removeEventListener('click', onRetry);
      shell.remove();
    },
  };
}
