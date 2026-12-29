import { readFileSync } from 'node:fs';
import { balance, contentAssetBindings } from '../src/content/catalog';
import { formatContentDiagnostic, validateContentPack } from '../src/content/validation';

const manifestPath = new URL('../references/assets/manifest.v3.json', import.meta.url);
try {
  const manifest: unknown = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const assets = manifest !== null && typeof manifest === 'object' && 'assets' in manifest && Array.isArray(manifest.assets)
    ? manifest.assets.map((entry: unknown) => entry !== null && typeof entry === 'object' && 'assetId' in entry ? entry.assetId : null)
    : [];
  const issues = validateContentPack({ balance, bindings: contentAssetBindings, assetIds: assets });
  if (issues.length) {
    issues.forEach((issue) => console.error(formatContentDiagnostic(issue)));
    process.exitCode = 1;
  } else {
    console.log(`Runtime content valid: ${balance.contentVersion}/${balance.balanceVersion}; ${balance.crops.length} crops, ${balance.animals.length} species, ${balance.recipes.length} recipes, ${contentAssetBindings.length} asset bindings. Asset bytes/approval are a separate release gate.`);
  }
} catch (error) {
  console.error(`references/assets/manifest.v3.json/manifest/read: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
