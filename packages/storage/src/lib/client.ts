// Packages
import dotenv from "dotenv";
import { S3Client } from "@aws-sdk/client-s3";

// Local Modules
import {
  type StorageConfigValues,
  StorageConfigSchema,
} from "@minidfs/schemas";

// Load this package's .env regardless of the process working directory.
dotenv.config({ path: new URL("../../.env", import.meta.url).pathname });

// Loads and validates storage environment variables
// Throws a Zod validation error if the configuration is invalid
function loadStorageConfig(): StorageConfigValues {
  return StorageConfigSchema.parse(process.env);
}

/**
 * @description Extracts storage metadata required by other parts of the application
 * @param config - Validated storage configuration
 * @returns The default bucket name and presigned URL expiration time
 */
export function getStorageMetadata(config: StorageConfigValues): {
  endpoint: StorageConfigValues["RUSTFS_ENDPOINT"];
  bucket: StorageConfigValues["RUSTFS_BUCKET"];
  presignedURLTTL: StorageConfigValues["RUSTFS_PRESIGNED_URL_TTL_SECONDS"];
  maxUploadSizeBytes: StorageConfigValues["MAX_UPLOAD_SIZE_BYTES"];
} {
  return {
    endpoint: config.RUSTFS_ENDPOINT,
    bucket: config.RUSTFS_BUCKET,
    presignedURLTTL: config.RUSTFS_PRESIGNED_URL_TTL_SECONDS,
    maxUploadSizeBytes: config.MAX_UPLOAD_SIZE_BYTES,
  };
}

/**
 * @description Creates an S3-compatible client configured to communicate with RustFS.
 * @param config - validated storage configuration
 * @returns Configured AWS-S3 client instance (RustFS uses AWS-S3 compatible SDK)
 */
export function createStorageConfig(config: StorageConfigValues): S3Client {
  return new S3Client({
    endpoint: config.RUSTFS_ENDPOINT,
    region: config.RUSTFS_REGION,
    // credenrials used to autheticate requests with RustFS
    credentials: {
      accessKeyId: config.RUSTFS_ACCESS_KEY_ID,
      secretAccessKey: config.RUSTFS_SECRET_ACCESS_KEY,
    },
    // Enables path-style URLs, which are commonly required by self-hosted S3-compatible services
    forcePathStyle: config.RUSTFS_FORCE_PATH_STYLE,
    maxAttempts: 3, // Uses the standard AWS SDK retry strategy with exponential backoff
    retryMode: "standard",
    requestChecksumCalculation: "WHEN_REQUIRED", // calculated request checksums only when required by the operation
  });
}

// Initialize the storage client and metadata using validated environment configuration

const storageConfig = loadStorageConfig();

export const storageClient = createStorageConfig(storageConfig);
export const storageMetadata = getStorageMetadata(storageConfig);
