export interface ContentAssetBinding {
  readonly kind: 'crop' | 'animal' | 'variant' | 'recipe' | 'store' | 'tool' | 'feed';
  readonly entityId: string;
  readonly assets: Readonly<Record<string, string>>;
}

export interface ContentPack {
  readonly balance: unknown;
  readonly bindings: unknown;
  readonly assetIds: unknown;
}

export interface ContentDiagnostic {
  readonly file: string;
  readonly entityId: string;
  readonly field: string;
  readonly message: string;
}
