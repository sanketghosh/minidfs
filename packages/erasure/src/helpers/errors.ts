// Base class for all erasure-related erros
export class ErasureError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ErasureError";
  }
}

// Invalid data/parity shard configuration
export class InvalidConfigError extends ErasureError {
  constructor(message: string) {
    super(message);
    this.name = "InvalidConfigError";
  }
}

// Fewer than the required number of shards are available
export class InsufficientShardsError extends ErasureError {
  constructor(
    public readonly required: number,
    public readonly available: number,
  ) {
    super(
      `Cannot reconstruct data: ${required} shards are required, but only ${available} are available.`,
    );

    this.name = "InsufficientShardsError";
  }
}

// Invalid or missing shard input
export class InvalidShardError extends ErasureError {
  constructor(message: string) {
    super(message);
    this.name = "InvalidShardError";
  }
}

// Shards have inconsistent sizes
export class ShardSizeMismatchError extends ErasureError {
  constructor(message: string) {
    super(message);
    this.name = "ShardSizeMismatchError";
  }
}

// Reed-Solomon reconstruction fails
export class ReconstructionError extends ErasureError {
  constructor(message: string) {
    super(message);
    this.name = "ReconstructionError";
  }
}
