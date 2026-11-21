import z from "zod";

export const StorageConfigSchema = z.object({
  RUSTFS_ENDPOINT: z
    .url("RustFS API endpoint must be a valid URL")
    .nonempty("RustFS endpoint must not be empty."),
  RUSTFS_CONSOLE_ENDPOINT: z
    .url("RustFS Console endpoint must be a valid URL.")
    .nonempty("RustFS endpoint must not be empty."),
  RUSTFS_BUCKET: z
    .string("RustFS bucket name must be a string.")
    .nonempty("RustFS bucket name must not be empty."),
  RUSTFS_REGION: z
    .string("RustFS region must be a string.")
    .nonempty("RustFS region must be nonempty."),
  RUSTFS_ACCESS_KEY: z
    .string("RustFS access key must be a string.")
    .nonempty("RustFS access key must be nonempty."),
  RUSTFS_SECRET_ACCESS_KEY: z
    .string("RustFS secret access key must be a string.")
    .nonempty("RustFS secret access key must be nonempty."),
  RUSTFS_FORCE_PATH_STYLE: z
    .boolean("RustFS force path style must true or false.")
    .nonoptional("RustFS force path style must be true or false."),
  RUSTFS_PRESIGNED_URL_TTL_SECONDS: z
    .number("RustFS presigned URL TTL seconds must be number.")
    .nonoptional("RustFS presigned URL TTL seconds must be nonoptional."),
  RUSTFS_MAX_UPLOAD_SIZE_BYTES: z
    .number("RustFS max upload size bytes must be number.")
    .nonoptional("RustFS max upload size bytes must be nonoptional."),
});

export type StorageConfigValues = z.infer<typeof StorageConfigSchema>;
