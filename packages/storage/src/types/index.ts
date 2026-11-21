export type StorageConfig = {
  endpoint: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
};

export type UploadOptions = {
  key: string;
  data: Uint8Array;
  contentType?: string;
  metadata?: Record<string, string>;
};

export type UploadResult = {
  bucket: string;
  key: string;
  etag?: string;
  versionId?: string;
};

export type ReturnMessage = {
  success: boolean;
  statusCode: number;
  message: string;
};

export type DownloadResult = {
  bucket: string;
  key: string;
  data: Uint8Array;
  contentType?: string;
  contentLength?: number;
  etag?: string;
  metadata?: Record<string, string>;
};

export type DeleteOptions = {
  key: string;
};

export type DeleteResult = {
  bucket: string;
  key: string;
  deleted: boolean;
};

export type ExistsOptions = {
  key: string;
};
