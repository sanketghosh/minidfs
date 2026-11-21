// Packages
import {
  CreateBucketCommand,
  HeadBucketCommand,
  S3ServiceException,
} from "@aws-sdk/client-s3";
import dotenv from "dotenv";

// Local Modules
import { storageClient, storageMetadata } from "./client";
import type { ReturnMessage } from "../types";

dotenv.config();

const { bucket: BUCKET_NAME } = storageMetadata;
// check whether a bucket exists
export async function checkBucketExists(
  bucketName: string = BUCKET_NAME,
): Promise<ReturnMessage> {
  try {
    await storageClient.send(
      new HeadBucketCommand({
        Bucket: bucketName,
      }),
    );
    return {
      success: true,
      statusCode: 200,
      message: `There is already an existing bucket named ${bucketName}.`,
    };
  } catch (error) {
    const statusCode = (error as S3ServiceException)?.$metadata?.httpStatusCode;
    if (statusCode === 400) {
      return {
        success: false,
        statusCode: 400,
        message: `No existing bucket named ${bucketName} exists.`,
      };
    }
    throw error;
  }
}

// create a bucket if the bucket does not exist
export async function ensureBucket(
  bucketName: string = BUCKET_NAME,
): Promise<void> {
  const exists = await checkBucketExists(bucketName);
  if (exists) {
    return;
  }

  try {
    await storageClient.send(
      new CreateBucketCommand({
        Bucket: bucketName,
      }),
    );
  } catch (error) {
    // another process might have created the bucket concurrently
    const existsNow = await checkBucketExists(bucketName);

    if (existsNow) {
      return;
    }
    throw error;
  }
}
