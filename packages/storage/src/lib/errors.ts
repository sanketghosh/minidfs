// Base Storage Error Class
export class StorageError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "StorageError";
  }
}

//  When Storage Configuration Is Invalid Or Incomplete
export class StorageConfigError extends StorageError {
  constructor(message: string) {
    super(message);
    this.name = "StorageConfigError";
  }
}

// When The Requested Storage Bucket Does Not Exist
export class BucketNotFoundError extends StorageError {
  constructor(bucket: string) {
    super(`Storage bucket ${bucket} does not exist.`);
    this.name = "BucketNotFoundError";
  }
}

// When A Requested Object Doesn't Exist Inside A Bucket
export class ObjectNotFoundError extends StorageError {
  constructor(key: string) {
    super(`Storage object ${key} was not found.`);
    this.name = "ObjectNotFoundError";
  }
}

// When Uploading An Object Fails.
export class ObjectUploadError extends StorageError {
  constructor(key: string, options?: ErrorOptions) {
    super(`Failed to upload object ${key}.`, options);
    this.name = "ObjectNotFoundError";
  }
}

// When Downloading An Existing Object Fails
export class ObjectDownloadError extends StorageError {
  constructor(key: string, options?: ErrorOptions) {
    super(`Failed to download object ${key}.`, options);
    this.name = "ObjectDownloadError";
  }
}

// When Deleting An Object Fails
export class ObjectDeleteError extends StorageError {
  constructor(key: string, options?: ErrorOptions) {
    super(`Failed to delete object ${key}.`, options);
    this.name = "ObjectDeleteError";
  }
}
