import { FileStatus, prisma } from "@minidfs/database";
import { DEFAULT_ERASURE_CONFIG, decodeFile } from "@minidfs/erasure";
import { ObjectNotFoundError, downloadObject } from "@minidfs/storage";

import {
  FileNotAvailableError,
  FileNotFoundError,
  FilesDownloadError,
} from "../errors/errors.ts";
import type {
  DownloadFileOptions,
  DownloadFileResult,
} from "../types/index.ts";
import { calculateChecksum } from "../utils/checksum.ts";

const TOTAL_SHARDS =
  DEFAULT_ERASURE_CONFIG.dataShards + DEFAULT_ERASURE_CONFIG.parityShards;

export async function downloadFile(
  options: DownloadFileOptions,
): Promise<DownloadFileResult> {
  const file = await prisma.file.findUnique({
    where: { id: options.fileId },
    include: {
      stripes: {
        orderBy: { stripeIndex: "asc" },
        include: { shards: true },
      },
    },
  });

  if (!file || file.userId !== options.userId) {
    throw new FileNotFoundError(options.fileId);
  }

  if (file.status !== FileStatus.UPLOADED) {
    throw new FileNotAvailableError(options.fileId);
  }

  try {
    const chunks: Uint8Array[] = [];

    for (const stripe of file.stripes) {
      const shards: Array<Uint8Array | null> = Array(TOTAL_SHARDS).fill(null);

      for (const shard of stripe.shards) {
        if (shard.shardIndex < 0 || shard.shardIndex >= TOTAL_SHARDS) {
          continue;
        }

        try {
          const object = await downloadObject(shard.storageKey);

          if (calculateChecksum(object.data) === shard.checksum) {
            shards[shard.shardIndex] = object.data;
          }
        } catch (error) {
          if (!(error instanceof ObjectNotFoundError)) {
            throw error;
          }
        }
      }

      chunks.push(
        await decodeFile({
          originalSize: stripe.originalSize,
          config: DEFAULT_ERASURE_CONFIG,
          shards,
        }),
      );
    }

    const size = chunks.reduce((total, chunk) => total + chunk.byteLength, 0);
    const data = new Uint8Array(size);
    let offset = 0;

    for (const chunk of chunks) {
      data.set(chunk, offset);
      offset += chunk.byteLength;
    }

    if (calculateChecksum(data) !== file.checksum) {
      throw new Error("Downloaded file checksum does not match stored checksum.");
    }

    return {
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
      size: file.size,
      data,
    };
  } catch (error) {
    if (
      error instanceof FileNotFoundError ||
      error instanceof FileNotAvailableError
    ) {
      throw error;
    }

    throw new FilesDownloadError({ cause: error });
  }
}
