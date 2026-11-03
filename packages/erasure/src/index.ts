// Configuration
import type { ErasureConfig } from "./helpers/config.ts";
import { DEFAULT_ERASURE_CONFIG, validateConfig } from "./helpers/config.ts";

// Types
import type {
  ShardType,
  EncodedShard,
  EncodedFile,
  DecodeInput,
} from "./helpers/types.ts";

// Encoding and decoding
import { encodeFile } from "./helpers/encode.ts";
import { decodeFile } from "./helpers/decode.ts";

// Stripe utilities
import { splitStripe, joinStripe } from "./helpers/stripe.ts";

import type { Stripe } from "./helpers/stripe.ts";

// Errors
import {
  ErasureError,
  InvalidConfigError,
  InsufficientShardsError,
  InvalidShardError,
  ShardSizeMismatchError,
  ReconstructionError,
} from "./helpers/errors.ts";

export {
  // Configuratiosn
  DEFAULT_ERASURE_CONFIG,
  validateConfig,
  type ErasureConfig,

  // Types
  type ShardType,
  type EncodedShard,
  type EncodedFile,
  type DecodeInput,

  // Encode
  encodeFile,
  // Decode
  decodeFile,

  // Stripe Utils
  splitStripe,
  joinStripe,
  type Stripe,

  // Errors
  ErasureError,
  InvalidConfigError,
  InsufficientShardsError,
  InvalidShardError,
  ShardSizeMismatchError,
  ReconstructionError,
};
