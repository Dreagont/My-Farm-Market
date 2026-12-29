import { BALANCE_VERSION, CONTENT_VERSION } from '../core/identity';
import { balance } from '../content/catalog';

/** This public entry is intentionally usable in a process with no browser. */
export function assertCompatibleContent(contentVersion: string, balanceVersion: string): void {
  if (contentVersion !== CONTENT_VERSION || balanceVersion !== BALANCE_VERSION) {
    throw new Error(`Unsupported content pack ${contentVersion}/${balanceVersion}; recovery is required`);
  }
}

export function getSimulationContentIdentity(): Readonly<{ contentVersion: string; balanceVersion: string }> {
  assertCompatibleContent(balance.contentVersion, balance.balanceVersion);
  return Object.freeze({ contentVersion: balance.contentVersion, balanceVersion: balance.balanceVersion });
}
