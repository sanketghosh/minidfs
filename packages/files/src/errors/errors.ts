export class FilesError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "FilesError";
  }
}

export class FileNotFoundError extends FilesError {
  constructor(fileId: string) {
    super(`File "${fileId}" was not found.`);
    this.name = "FileNotFoundError";
  }
}

export class FileNotAvailableError extends FilesError {
  constructor(fileId: string) {
    super(`File "${fileId}" is not available for download.`);
    this.name = "FileNotAvailableError";
  }
}

export class FilesUploadError extends FilesError {
  constructor(options?: ErrorOptions) {
    super("File upload failed.", options);
    this.name = "FilesUploadError";
  }
}

export class FilesDownloadError extends FilesError {
  constructor(options?: ErrorOptions) {
    super("File download failed.", options);
    this.name = "FilesDownloadError";
  }
}
