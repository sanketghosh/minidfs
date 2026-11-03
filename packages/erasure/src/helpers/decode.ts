import type { DecodeInput } from "./types.ts";

import { validateConfig } from "./config.ts";
import { reconstructDataShards } from "./adapter.ts";
import { joinStripe } from "./stripe.ts";
import { InvalidShardError, ShardSizeMismatchError } from "./errors.ts";

/**
 * Reconstructs the original file from available data and parity shards.
 * Missing or corrupted shards must be represented by null.
 */
export async function decodeFile(input: DecodeInput): Promise<Uint8Array> {
  const { originalSize, config, shards } = input;

  validateConfig(config);

  if (!Number.isSafeInteger(originalSize) || originalSize < 0) {
    throw new InvalidShardError(
      "originalSize must be a non-negative safe integer.",
    );
  }

  const totalShards = config.dataShards + config.parityShards;

  if (shards.length !== totalShards) {
    throw new InvalidShardError(
      `Expected ${totalShards} shards, received ${shards.length}.`,
    );
  }

  // Validate that all available shards have the same size.
  const availableShards = shards.filter((shard) => shard !== null);

  const firstShard = availableShards[0];

  if (!firstShard) {
    throw new InvalidShardError("No available shards to reconstruct.");
  }

  for (const shard of availableShards) {
    if (shard.length !== firstShard.length) {
      throw new ShardSizeMismatchError(
        "All available shards must have the same size.",
      );
    }
  }

  // Reconstruct the original data shards.
  const dataShards = await reconstructDataShards(
    shards,
    config.dataShards,
    config.parityShards,
  );

  // Join the data shards and remove padding.
  return joinStripe(dataShards, originalSize);
}
