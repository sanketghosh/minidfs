import { StorageNodeStatus, prisma } from "@minidfs/database";
import { storageMetadata } from "@minidfs/storage";

export async function ensureStorageNode(): Promise<string> {
  const endpoint = storageMetadata.endpoint;
  const name = new URL(endpoint).host;

  const node = await prisma.storageNode.upsert({
    where: { endpoint },
    create: {
      name,
      endpoint,
      status: StorageNodeStatus.ONLINE,
      lastHeartbeat: new Date(),
    },
    update: {
      status: StorageNodeStatus.ONLINE,
      lastHeartbeat: new Date(),
    },
  });

  return node.id;
}
