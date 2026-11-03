import {
  DEFAULT_ERASURE_CONFIG,
  validateConfig,
  type ErasureConfig,
} from "./config.ts";

import type { EncodedShard, EncodedFile } from "./types.ts";

import { splitStripe } from "./stripe.ts";
import { encodeShards } from "./adapter.ts";
import { InvalidShardError } from "./errors.ts";

/**
 * Encodes a file using Reed-Solomon erasure coding.
 *
 * Splits the input into data shards, generates parity shards,
 * and returns all shards with their metadata.
 */
export async function encodeFile(
  data: Uint8Array,
  config: ErasureConfig = DEFAULT_ERASURE_CONFIG,
): Promise<EncodedFile> {
  validateConfig(config);

  if (data.length === 0) {
    throw new InvalidShardError("Cannot encode an empty file.");
  }

  // Split the original file into equally sized data shards.
  const stripe = splitStripe(data, config);

  // Generate parity shards using the Reed-Solomon adapter.
  const allShards = await encodeShards(stripe.dataShards, config.parityShards);

  // Attach metadata to every shard.
  const shards: EncodedShard[] = allShards.map((shard, index) => ({
    index,
    type: index < config.dataShards ? "data" : "parity",
    data: shard,
  }));

  return {
    originalSize: data.length,
    shardSize: stripe.shardSize,
    config: { ...config },
    shards,
  };
}
