// Packages
import { HeadObjectCommand } from "@aws-sdk/client-s3";

// Local Modules
import type { ExistsOptions } from "../types";
import { storageClient, storageMetadata } from "./client";

// Get the default storage bucket from the storage configuration
const { bucket: BUCKET_NAME } = storageMetadata;

/**
@description hecks whether an object exists in the configured storage bucket.
@param options - Object key to check.
@returns True if the object exists, otherwise false.
@throws Error if the object key is empty.
@throws Error if the existence check fails for reasons other than a missing object.
*/
export async function objectExists(options: ExistsOptions): Promise<boolean> {
  const { key } = options;

  // Prevent requests with empty or whitespace-only object keys.
  if (!key.trim()) {
    throw new Error("Object key cannot be empty.");
  }

  try {
    // Send a HeadObject request to check object existence without downloading its contents.
    await storageClient.send(
      new HeadObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
      }),
    );
    return true;
  } catch (error) {
    // A 404 response indicates that the requested object does not exist.
    if (
      error instanceof Error &&
      (error.name === "NotFound" || error.name === "NoSuchKey")
    ) {
      return false;
    }
    // Preverse other errors for the caller to handle
    throw error;
  }
}
