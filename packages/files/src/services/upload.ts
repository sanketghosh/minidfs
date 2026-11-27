import { FileStatus, ShardType, prisma } from "@minidfs/database";
import {
  DEFAULT_ERASURE_CONFIG,
  encodeFile,
  type EncodedFile,
} from "@minidfs/erasure";
import {
  deleteObject,
  ensureBucket,
  storageMetadata,
  uploadObject,
} from "@minidfs/storage";

import { FilesUploadError } from "../errors/errors.ts";
import { ensureStorageNode } from "../lib/node.ts";
import type { UploadFileOptions, UploadFileResult } from "../types/index.ts";
import { calculateChecksum } from "../utils/checksum.ts";

const STRIPE_DATA_SIZE = 1024 * 1024;

export async function uploadFile(
  options: UploadFileOptions,
): Promise<UploadFileResult> {
  const { userId, name, data, mimeType = "application/octet-stream" } = options;

  if (!userId.trim()) {
    throw new FilesUploadError(new Error("A user id is required."));
  }

  if (!name.trim()) {
    throw new FilesUploadError(new Error("A file name is required."));
  }

  if (data.byteLength === 0) {
    throw new FilesUploadError(new Error("Cannot upload an empty file."));
  }

  if (data.byteLength > storageMetadata.maxUploadSizeBytes) {
    throw new FilesUploadError(new Error("File exceeds the maximum upload size."));
  }

  const checksum = calculateChecksum(data);
  const uploadedKeys: string[] = [];
  let fileId: string | undefined;

  try {
    await ensureBucket();
    const nodeId = await ensureStorageNode();

    const file = await prisma.file.create({
      data: {
        userId,
        name,
        mimeType,
        size: BigInt(data.byteLength),
        checksum,
        status: FileStatus.UPLOADING,
      },
    });
    fileId = file.id;

    let stripeIndex = 0;

    for (let offset = 0; offset < data.byteLength; offset += STRIPE_DATA_SIZE) {
      const chunk = data.slice(
        offset,
        Math.min(offset + STRIPE_DATA_SIZE, data.byteLength),
      );
      const encoded: EncodedFile = await encodeFile(
        chunk,
        DEFAULT_ERASURE_CONFIG,
      );

      const stripe = await prisma.stripe.create({
        data: {
          fileId: file.id,
          stripeIndex,
          originalSize: encoded.originalSize,
        },
      });

      const shards = encoded.shards.map((shard) => {
        const key = `files/${file.id}/${stripe.id}/${shard.index}`;
        uploadedKeys.push(key);

        return {
          stripeId: stripe.id,
          shardIndex: shard.index,
          type: shard.type === "data" ? ShardType.DATA : ShardType.PARITY,
          storageKey: key,
          checksum: calculateChecksum(shard.data),
          size: BigInt(shard.data.byteLength),
          nodeId,
          data: shard.data,
        };
      });

      for (const shard of shards) {
        await uploadObject({
          key: shard.storageKey,
          data: shard.data,
          contentType: "application/octet-stream",
          metadata: {
            fileId: file.id,
            stripeId: stripe.id,
            shardIndex: String(shard.shardIndex),
            shardType: shard.type.toLowerCase(),
          },
        });
      }

      await prisma.shard.createMany({
        data: shards.map(({ data: _data, ...record }) => record),
      });

      stripeIndex += 1;
    }

    const uploaded = await prisma.file.update({
      where: { id: file.id },
      data: { status: FileStatus.UPLOADED },
    });

    return {
      id: uploaded.id,
      name: uploaded.name,
      size: uploaded.size,
      checksum: uploaded.checksum,
      status: uploaded.status,
    };
  } catch (error) {
    if (fileId) {
      await prisma.file
        .update({ where: { id: fileId }, data: { status: FileStatus.FAILED } })
        .catch(() => undefined);
    }

    await Promise.all(
      uploadedKeys.map((key) => deleteObject({ key }).catch(() => undefined)),
    );

    throw new FilesUploadError({ cause: error });
  }
}
