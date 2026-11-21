// Packages
import {
  PutObjectCommand,
  type PutObjectAclCommandInput,
  type PutObjectCommandInput,
} from "@aws-sdk/client-s3";

// Local Modules
import { storageClient, storageMetadata } from "./client";
import type { UploadOptions, UploadResult } from "../types";

// Get the default storage bucket from the storage configuration
const { bucket: BUCKET_NAME } = storageMetadata;

/**
 * @description Uploads an object to the configured storage bucket.
 * @param options - Object data, key, content type, and optional metadata.
 * @returns Upload results containing the bucket, key, ETag and version ID
 * @throws ObjectUploadError if the upload operation fails.
 * @throws Error if the object key is empty or the data is empty.
 */
export async function uploadObject(
  options: UploadOptions,
): Promise<UploadResult> {
  const {
    data,
    key,
    contentType = "application/octet-stream",
    metadata,
  } = options;

  if (!key.trim()) {
    throw new Error("Object key cannot be empty.");
  }

  if (data.length === 0) {
    throw new Error("Cannot upload an empty object.");
  }

  const input: PutObjectCommandInput = {
    Bucket: BUCKET_NAME,
    Key: key,
    Body: data,
    ContentLength: data.byteLength,
    ContentType: contentType,
    Metadata: metadata,
  };

  const result = await storageClient.send(new PutObjectCommand(input));

  return {
    bucket: BUCKET_NAME,
    key,
    etag: result.ETag,
    versionId: result.VersionId,
  };
}
