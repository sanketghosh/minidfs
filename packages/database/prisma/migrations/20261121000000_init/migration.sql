-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "dfs";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "user";

-- CreateEnum
CREATE TYPE "dfs"."ShardType" AS ENUM ('DATA', 'PARITY');

-- CreateEnum
CREATE TYPE "dfs"."StorageNodeStatus" AS ENUM ('ONLINE', 'OFFLINE', 'DEGRADED', 'MAINTENANCE');

-- CreateTable
CREATE TABLE "dfs"."File" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "size" BIGINT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "checksum" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dfs"."Shard" (
    "id" TEXT NOT NULL,
    "shardIndex" INTEGER NOT NULL,
    "type" "dfs"."ShardType" NOT NULL,
    "storageKey" TEXT NOT NULL,
    "checksum" TEXT NOT NULL,
    "size" BIGINT NOT NULL,
    "stripeId" TEXT NOT NULL,
    "nodeId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Shard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dfs"."StorageNode" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "endpoint" TEXT NOT NULL,
    "status" "dfs"."StorageNodeStatus" NOT NULL DEFAULT 'OFFLINE',
    "lastHeartbeat" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StorageNode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dfs"."Stripe" (
    "id" TEXT NOT NULL,
    "stripeIndex" INTEGER NOT NULL,
    "originalSize" INTEGER NOT NULL,
    "fileId" TEXT NOT NULL,

    CONSTRAINT "Stripe_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user"."users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user"."session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user"."account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user"."verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Shard_nodeId_idx" ON "dfs"."Shard"("nodeId");

-- CreateIndex
CREATE INDEX "Shard_stripeId_idx" ON "dfs"."Shard"("stripeId");

-- CreateIndex
CREATE UNIQUE INDEX "Shard_stripeId_shardIndex_key" ON "dfs"."Shard"("stripeId", "shardIndex");

-- CreateIndex
CREATE UNIQUE INDEX "StorageNode_name_key" ON "dfs"."StorageNode"("name");

-- CreateIndex
CREATE UNIQUE INDEX "StorageNode_endpoint_key" ON "dfs"."StorageNode"("endpoint");

-- CreateIndex
CREATE INDEX "StorageNode_status_idx" ON "dfs"."StorageNode"("status");

-- CreateIndex
CREATE UNIQUE INDEX "Stripe_fileId_stripeIndex_key" ON "dfs"."Stripe"("fileId", "stripeIndex");

-- CreateIndex
CREATE UNIQUE INDEX "users_id_key" ON "user"."users"("id");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "user"."users"("email");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "user"."session"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "user"."session"("token");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "user"."account"("userId");

-- CreateIndex
CREATE INDEX "verification_identifier_idx" ON "user"."verification"("identifier");

-- AddForeignKey
ALTER TABLE "dfs"."File" ADD CONSTRAINT "File_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dfs"."Shard" ADD CONSTRAINT "Shard_stripeId_fkey" FOREIGN KEY ("stripeId") REFERENCES "dfs"."Stripe"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dfs"."Shard" ADD CONSTRAINT "Shard_nodeId_fkey" FOREIGN KEY ("nodeId") REFERENCES "dfs"."StorageNode"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dfs"."Stripe" ADD CONSTRAINT "Stripe_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "dfs"."File"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
