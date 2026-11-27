import { createHash } from "crypto";

export function calculateChecksum(data: Uint8Array): string {
  return createHash("sha256").update(data).digest("hex");
}
