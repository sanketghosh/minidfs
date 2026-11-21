// Packages
import {
  GetObjectCommand,
  NoSuchKey,
  type GetObjectCommandOutput,
} from "@aws-sdk/client-s3";

// Local Modules
import type { DownloadResult } from "../types";
import { storageClient, storageMetadata } from "./client";
import { ObjectNotFoundError } from "./errors";

//  Get the default storage bucket from the storage configuration.
const { bucket: BUCKET_NAME } = storageMetadata;

/**
 * @description Checks whether an error indicates that the requested object does not exist. Handles both the AWS SDK NoSuchKey exception and generic S3-compatible responses that return and HTTP 404 Status.
 * @param error - Error returned by the S3 client
 * @returns True if the object was not found, otherwise false.
 */
async function isNotFound(error: unknown): Promise<boolean> {
  if (error instanceof NoSuchKey) {
    return true;
  }

  if (typeof error === "object" && error != null && "$metadata" in error) {
    const metadata = error.$metadata;

    if (
      typeof metadata === "object" &&
      metadata !== null &&
      "httpStatusCode" in metadata &&
      metadata.httpStatusCode === 404
    ) {
      return true;
    }
  }
  return false;
}

/**
 * @description Downloads an object from the configured storage bucket
 * @param key - Unique key identifying the object inside the bucket
 * @returns Downloaded file data along with its storage metadata
 * @throws ObjectNotFoundError if the requested object does not exist.
 */
export async function downloadObject(key: string): Promise<DownloadResult> {
  if (!key.trim()) {
    throw new Error("Object key cannot be empty.");
  }

  let result: GetObjectCommandOutput;

  try {
    result = await storageClient.send(
      new GetObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
      }),
    );
  } catch (error) {
    if (await isNotFound(error)) {
      throw new ObjectNotFoundError(key);
    }
    throw error;
  }

  if (!result.Body) {
    throw new Error(`Object ${key} returned an empty response body.`);
  }

  const data = await result.Body.transformToByteArray();

  return {
    bucket: BUCKET_NAME,
    key,
    data,
    contentType: result.ContentType,
    contentLength: result.ContentLength,
    etag: result.ETag,
    metadata: result.Metadata,
  };
}
