import {
  FileNotAvailableError,
  FileNotFoundError,
  FilesDownloadError,
  FilesUploadError,
  downloadFile,
  uploadFile,
} from "@minidfs/files";
import { HTTP_STATUS } from "@minidfs/helpers";
import { storageMetadata } from "@minidfs/storage";
import { Router, type NextFunction, type Request, type Response } from "express";
import multer from "multer";

import { auth } from "@/lib/auth";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: storageMetadata.maxUploadSizeBytes },
});

const router = Router();

async function getUserId(request: Request): Promise<string | null> {
  const headers = new Headers();

  for (const [name, value] of Object.entries(request.headers)) {
    if (value === undefined) continue;

    if (Array.isArray(value)) {
      for (const item of value) headers.append(name, item);
    } else {
      headers.append(name, value);
    }
  }

  const session = await auth.api.getSession({ headers });
  return session?.user.id ?? null;
}

router.post("/upload", upload.single("file"), async (request, response, next) => {
  try {
    const userId = await getUserId(request);

    if (!userId) {
      response
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json({ error: "Authentication is required." });
      return;
    }

    const file = request.file;

    if (!file) {
      response
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ error: "A file is required in the 'file' field." });
      return;
    }

    const result = await uploadFile({
      userId,
      name: file.originalname,
      data: new Uint8Array(file.buffer),
      mimeType: file.mimetype || undefined,
    });

    response.status(HTTP_STATUS.CREATED).json({
      file: { ...result, size: result.size.toString() },
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id/download", async (request, response, next) => {
  try {
    const userId = await getUserId(request);

    if (!userId) {
      response
        .status(HTTP_STATUS.UNAUTHORIZED)
        .json({ error: "Authentication is required." });
      return;
    }

    const result = await downloadFile({
      userId,
      fileId: String(request.params.id),
    });

    response.setHeader("Content-Type", result.mimeType);
    response.setHeader("Content-Length", result.size.toString());
    response.setHeader(
      "Content-Disposition",
      `attachment; filename*=UTF-8''${encodeURIComponent(result.name)}`,
    );
    response.status(HTTP_STATUS.OK).send(Buffer.from(result.data));
  } catch (error) {
    next(error);
  }
});

router.use(
  (error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    if (error instanceof Error && error.name === "MulterError") {
      const code = (error as Error & { code?: string }).code;

      if (code === "LIMIT_FILE_SIZE") {
        response
          .status(HTTP_STATUS.PAYLOAD_TOO_LARGE)
          .json({ error: "File exceeds the maximum upload size." });
        return;
      }
    }

    if (error instanceof FileNotFoundError) {
      response.status(HTTP_STATUS.NOT_FOUND).json({ error: error.message });
      return;
    }

    if (error instanceof FileNotAvailableError) {
      response.status(HTTP_STATUS.CONFLICT).json({ error: error.message });
      return;
    }

    if (
      error instanceof FilesUploadError ||
      error instanceof FilesDownloadError
    ) {
      response
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ error: error.message });
      return;
    }

    response
      .status(HTTP_STATUS.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error." });
  },
);

export default router;
