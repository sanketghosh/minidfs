import type { ErasureConfig } from "./config";

export type ShardType = "data" | "parity";

export type EncodedShard = {
  // position of this shard in the complete shard set, starting at 0
  index: number;
  // whether this shard contains original data or parity data
  type: ShardType;
  // binary contents of the shard
  data: Uint8Array;
};

export type EncodedFile = {
  // original file size in bytes, before padding
  originalSize: number;
  // size of each shard in bytes
  shardSize: number;
  // erasure coding configuration used to encode this file
  config: ErasureConfig;
  // all data and parity shards
  shards: EncodedShard[];
};

export type DecodeInput = {
  // original file size used to remove padding after reconstruction
  originalSize: number;
  // configuration used when the file was encoded
  config: ErasureConfig;
  // shards ordered by their index
  // use null for a missing or corrupted shard
  shards: Array<Uint8Array | null>;
};
