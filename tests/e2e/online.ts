import type { Locator, Page } from '@playwright/test';

// Inspect the release profile without reading or modifying the app's in-memory draft.
export async function disk(p: Page) {
  return p.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open('my-farm-market');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve(req.result);
    });
    try {
      const text = await new Promise<string>((resolve, reject) => {
        const req = db.transaction('profiles').objectStore('profiles').get('main');
        req.onerror = () => reject(req.error);
        req.onsuccess = () => resolve(req.result);
      });
      return JSON.parse(text).save;
    } finally {
      db.close();
    }
  });
}

// Only for online scenarios with an installed Playwright clock. Keep rendering
// stalls out of elapsed time and let queued saves and lease heartbeats run.
export async function pauseOnline(p: Page) {
  await p.clock.pauseAt(new Date((await p.evaluate(() => Date.now())) + 1000));
}

export async function advance(p: Page, steps: number, ms = 4000) {
  for (let i = 0; i < steps; i++) {
    await p.clock.fastForward(ms);
    await disk(p);
  }
}

// The game projects durable commands into the panel on a subsequent frame.
export async function submitOnline(p: Page, control: Locator) {
  await control.click();
  do {
    await disk(p);
    await p.clock.fastForward(250);
  } while (await p.locator('.panel-body[aria-busy=true]').count());
}
