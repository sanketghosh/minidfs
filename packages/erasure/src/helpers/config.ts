export type ErasureConfig = {
  dataShards: number;
  parityShards: number;
};

export const DEFAULT_ERASURE_CONFIG: Readonly<ErasureConfig> = {
  dataShards: 6,
  parityShards: 3,
};

export function validateConfig(config: ErasureConfig): void {
  const { dataShards, parityShards } = config;

  if (!Number.isInteger(dataShards) || dataShards < 1) {
    throw new Error("Datashards must be a positive integer.");
  }

  if (!Number.isInteger(parityShards) || parityShards < 1) {
    throw new Error("Parityshards must be a positive integer.");
  }

  if (dataShards + parityShards > 255) {
    throw new Error("Total number of shards cannot exceed 255");
  }
}
