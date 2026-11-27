// import functions
import {
  createStorageConfig,
  getStorageMetadata,
  storageClient,
  storageMetadata,
} from "./lib/client";
import {
  BucketNotFoundError,
  ObjectDeleteError,
  ObjectDownloadError,
  ObjectNotFoundError,
  ObjectUploadError,
  StorageConfigError,
  StorageError,
} from "./lib/errors";
import { objectExists } from "./lib/exists";
import { uploadObject } from "./lib/upload";
import { deleteObject } from "./lib/delete";
import { downloadObject } from "./lib/download";
import { checkBucketExists, ensureBucket } from "./lib/bucket";

// import types
import type {
  DeleteOptions,
  DeleteResult,
  DownloadResult,
  ExistsOptions,
  ReturnMessage,
  StorageConfig,
  UploadOptions,
  UploadResult,
  UploadFileOptions,
  UploadFileResult,
} from "./types";

// export functions
export {
  // client functions/configs
  createStorageConfig,
  getStorageMetadata,
  storageClient,
  storageMetadata,

  // errors classes
  BucketNotFoundError,
  ObjectDeleteError,
  ObjectDownloadError,
  ObjectNotFoundError,
  ObjectUploadError,
  StorageConfigError,
  StorageError,

  // exists functions
  objectExists,

  // upload functions
  uploadObject,

  // delete functions
  deleteObject,

  // download functions
  downloadObject,

  // bucket functions
  checkBucketExists,
  ensureBucket,
};

export type {
  DeleteOptions,
  DeleteResult,
  DownloadResult,
  ExistsOptions,
  ReturnMessage,
  StorageConfig,
  UploadOptions,
  UploadResult,
  UploadFileOptions,
  UploadFileResult,
};
