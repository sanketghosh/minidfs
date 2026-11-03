import type { ErasureConfig } from "./config.ts";
import { validateConfig } from "./config.ts";
import { InvalidShardError, ShardSizeMismatchError } from "./errors.ts";

export type Stripe = {
  // Original number of bytes represented by this stripe.
  originalSize: number;
  //Size of each data shard in bytes.
  shardSize: number;
  // Data shards, ordered by their index.
  dataShards: Uint8Array[];
};

/**
 * Splits a buffer into equally sized data shards.
 * The final shard is padded with zeros when necessary.
 */
export function splitStripe(data: Uint8Array, config: ErasureConfig): Stripe {
  validateConfig(config);

  if (data.length === 0) {
    throw new InvalidShardError("Cannot split an empty buffer.");
  }

  const { dataShards } = config;
  const shardSize = Math.ceil(data.length / dataShards);
  const paddedSize = shardSize * dataShards;

  const paddedData = new Uint8Array(paddedSize);
  paddedData.set(data);

  const shards: Uint8Array[] = [];

  for (let i = 0; i < dataShards; i++) {
    const start = i * shardSize;
    const end = start + shardSize;

    shards.push(paddedData.slice(start, end));
  }

  return {
    originalSize: data.length,
    shardSize,
    dataShards: shards,
  };
}

/**
 * Joins data shards into the original buffer.
 * Padding is removed using the original size.
 */
export function joinStripe(
  shards: Uint8Array[],
  originalSize: number,
): Uint8Array {
  if (!Number.isInteger(originalSize) || originalSize < 0) {
    throw new InvalidShardError("originalSize must be a non-negative integer.");
  }

  const firstShard = shards[0];

  if (!firstShard) {
    throw new InvalidShardError("At least one shard is required.");
  }

  const shardSize = firstShard.length;

  for (const shard of shards) {
    if (shard.length !== shardSize) {
      throw new ShardSizeMismatchError(
        "All data shards must have the same size.",
      );
    }
  }

  const combined = new Uint8Array(shards.length * shardSize);

  for (const [index, shard] of shards.entries()) {
    combined.set(shard, index * shardSize);
  }

  if (originalSize > combined.length) {
    throw new InvalidShardError(
      "originalSize exceeds the combined shard capacity.",
    );
  }

  return combined.slice(0, originalSize);
}
