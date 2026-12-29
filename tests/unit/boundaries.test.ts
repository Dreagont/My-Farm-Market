import { describe, expect, it } from 'vitest';
import { assertCompatibleContent, getSimulationContentIdentity } from '../../src/sim/index';

describe('P00.04 headless simulation boundary', () => {
  it('CF-P00.04 imports and calls the public module without window, canvas or Pixi', () => {
    expect('window' in globalThis).toBe(false);
    expect('document' in globalThis).toBe(false);
    expect(getSimulationContentIdentity()).toEqual({ contentVersion: '3.1.1', balanceVersion: 'WEB_BALANCE_V3' });
  });

  it('requires recovery for unknown content instead of choosing a fallback', () => {
    expect(() => assertCompatibleContent('unknown', 'WEB_BALANCE_V3')).toThrow('recovery is required');
    expect(() => assertCompatibleContent('3.1.1', 'WEB_BALANCE_V2')).toThrow('recovery is required');
  });
});
