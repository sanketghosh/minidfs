import type { FileStatus } from "@minidfs/database";

export type UploadFileOptions = {
  userId: string;
  name: string;
  data: Uint8Array;
  mimeType?: string;
};

export type UploadFileResult = {
  id: string;
  name: string;
  size: bigint;
  checksum: string;
  status: FileStatus;
};

export type DownloadFileOptions = {
  userId: string;
  fileId: string;
};

export type DownloadFileResult = {
  id: string;
  name: string;
  mimeType: string;
  size: bigint;
  data: Uint8Array;
};
