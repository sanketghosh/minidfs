// Packages
import { DeleteObjectCommand } from "@aws-sdk/client-s3";

// Local Modules
import { ObjectDeleteError } from "./errors";
import { storageClient, storageMetadata } from "./client";
import type { DeleteOptions, DeleteResult } from "../types";

const { bucket: BUCKET_NAME } = storageMetadata;

// Deletes object from the storage bucket
// S3 DeleteObject is idempotent: deleting a non-existent object normally succeeds without returning an error
export async function deleteObject(
  options: DeleteOptions,
): Promise<DeleteResult> {
  const { key } = options;

  if (!key.trim()) {
    throw new Error("Object key cannot be empty.");
  }

  try {
    await storageClient.send(
      new DeleteObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
      }),
    );
    return {
      bucket: BUCKET_NAME,
      key,
      deleted: true,
    };
  } catch (error) {
    throw new ObjectDeleteError(key, { cause: error });
  }
}
