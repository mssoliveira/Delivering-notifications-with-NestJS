-- CreateEnum
CREATE TYPE "StatusNotification" AS ENUM ('pending', 'sent', 'failed');

-- CreateEnum
CREATE TYPE "ChannelTypes" AS ENUM ('EMAIL', 'PUSH', 'SMS');

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "channel" "ChannelTypes" NOT NULL,
    "status" "StatusNotification" NOT NULL DEFAULT 'pending',
    "payload" JSONB NOT NULL,
    "retries" BIGINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sent_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "templates" (
    "id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "channel" "ChannelTypes" NOT NULL,
    "subject" TEXT,
    "body" TEXT NOT NULL,

    CONSTRAINT "templates_pkey" PRIMARY KEY ("id")
);
