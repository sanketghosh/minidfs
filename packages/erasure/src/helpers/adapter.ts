import { ReedSolomonErasure } from "@digitaldefiance/reed-solomon-erasure.wasm";

import {
  InsufficientShardsError,
  InvalidShardError,
  ReconstructionError,
  ShardSizeMismatchError,
} from "./errors.ts";

type ReedSolomonEngine = Awaited<
  ReturnType<typeof ReedSolomonErasure.fromCurrentDirectory>
>;

let enginePromise: Promise<ReedSolomonEngine> | undefined;

/**
 * Initializes the WASM engine once and reuses it.
 */
async function getEngine(): Promise<ReedSolomonEngine> {
  if (!enginePromise) {
    enginePromise = ReedSolomonErasure.fromCurrentDirectory().catch(
      (error: unknown) => {
        enginePromise = undefined;
        throw new ReconstructionError(
          `Failed to initialize Reed-Solomon engine: ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      },
    );
  }

  return enginePromise;
}

/**
 * Encodes data shards and generates parity shards.
 *
 * Returns all shards in index order:
 * data shards first, followed by parity shards.
 */
export async function encodeShards(
  dataShards: Uint8Array[],
  parityShardCount: number,
): Promise<Uint8Array[]> {
  if (dataShards.length === 0) {
    throw new InvalidShardError("At least one data shard is required.");
  }

  if (!Number.isInteger(parityShardCount) || parityShardCount < 1) {
    throw new InvalidShardError("parityShardCount must be a positive integer.");
  }

  const shardSize = dataShards[0]?.length;

  if (shardSize === undefined || shardSize === 0) {
    throw new InvalidShardError("Data shards cannot be empty.");
  }

  for (const shard of dataShards) {
    if (shard.length !== shardSize) {
      throw new ShardSizeMismatchError(
        "All data shards must have the same size.",
      );
    }
  }

  const totalShards = dataShards.length + parityShardCount;

  if (totalShards > 255) {
    throw new InvalidShardError("Total number of shards cannot exceed 255.");
  }

  const engine = await getEngine();

  const buffer = new Uint8Array(shardSize * totalShards);

  for (const [index, shard] of dataShards.entries()) {
    buffer.set(shard, index * shardSize);
  }

  const result = engine.encode(buffer, dataShards.length, parityShardCount);

  if (result !== ReedSolomonErasure.RESULT_OK) {
    throw new ReconstructionError(
      `Reed-Solomon encoding failed with error code: ${result}.`,
    );
  }

  const shards: Uint8Array[] = [];

  for (let i = 0; i < totalShards; i++) {
    const start = i * shardSize;
    shards.push(buffer.slice(start, start + shardSize));
  }

  return shards;
}

/**
 * Reconstructs missing data shards.
 *
 * The input array must contain data and parity shards in index order.
 * Missing shards must be represented by null.
 *
 * Returns the reconstructed data shards only.
 */
export async function reconstructDataShards(
  shards: Array<Uint8Array | null>,
  dataShardCount: number,
  parityShardCount: number,
): Promise<Uint8Array[]> {
  if (
    !Number.isInteger(dataShardCount) ||
    dataShardCount < 1 ||
    !Number.isInteger(parityShardCount) ||
    parityShardCount < 1
  ) {
    throw new InvalidShardError("Invalid shard configuration.");
  }

  const totalShards = dataShardCount + parityShardCount;

  if (totalShards > 255 || shards.length !== totalShards) {
    throw new InvalidShardError(`Expected exactly ${totalShards} shards.`);
  }

  const availableCount = shards.filter((shard) => shard !== null).length;

  if (availableCount < dataShardCount) {
    throw new InsufficientShardsError(dataShardCount, availableCount);
  }

  const firstAvailable = shards.find((shard) => shard !== null);

  if (!firstAvailable || firstAvailable.length === 0) {
    throw new InvalidShardError("Available shards cannot be empty.");
  }

  const shardSize = firstAvailable.length;

  for (const shard of shards) {
    if (shard !== null && shard.length !== shardSize) {
      throw new ShardSizeMismatchError(
        "All available shards must have the same size.",
      );
    }
  }

  const engine = await getEngine();

  const buffer = new Uint8Array(shardSize * totalShards);

  const shardsAvailable = shards.map((shard, index) => {
    if (shard === null) {
      return false;
    }

    buffer.set(shard, index * shardSize);
    return true;
  });

  const result = engine.reconstruct(
    buffer,
    dataShardCount,
    parityShardCount,
    shardsAvailable,
  );

  if (result !== ReedSolomonErasure.RESULT_OK) {
    throw new ReconstructionError(
      `Reed-Solomon reconstruction failed with error code: ${result}.`,
    );
  }

  const reconstructed: Uint8Array[] = [];

  for (let i = 0; i < dataShardCount; i++) {
    const start = i * shardSize;
    reconstructed.push(buffer.slice(start, start + shardSize));
  }

  return reconstructed;
}
