import z from "zod";

export const StorageConfigSchema = z.object({
  RUSTFS_ENDPOINT: z.url("RustFS API endpoint must be a valid URL."),
  RUSTFS_CONSOLE_URL: z.url("RustFS console endpoint must be a valid URL."),
  RUSTFS_REGION: z.string().min(1, "RustFS region must not be empty."),
  RUSTFS_BUCKET: z.string().min(1, "RustFS bucket name must not be empty."),
  RUSTFS_ACCESS_KEY_ID: z
    .string()
    .min(1, "RustFS access key must not be empty."),
  RUSTFS_SECRET_ACCESS_KEY: z
    .string()
    .min(1, "RustFS secret access key must not be empty."),
  RUSTFS_FORCE_PATH_STYLE: z
    .enum(["true", "false"])
    .transform((value) => value === "true"),
  RUSTFS_PRESIGNED_URL_TTL_SECONDS: z.coerce.number().int().positive(),
  MAX_UPLOAD_SIZE_BYTES: z.coerce.number().int().positive(),
});

export type StorageConfigValues = z.infer<typeof StorageConfigSchema>;
