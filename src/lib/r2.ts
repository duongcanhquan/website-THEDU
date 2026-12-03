import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

type R2Config = {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  publicUrl: string;
};

export function readR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  const publicUrl = process.env.R2_PUBLIC_URL;
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicUrl) return null;
  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    publicUrl: publicUrl.replace(/\/$/, ""),
  };
}

function r2Client(config: R2Config): S3Client {
  return new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
}

export async function presignWebpUpload(
  size: number,
): Promise<{ uploadUrl: string; publicUrl: string; storageKey: string } | null> {
  const config = readR2Config();
  if (!config) return null;

  const storageKey = `content/${crypto.randomUUID()}.webp`;
  const command = new PutObjectCommand({
    Bucket: config.bucket,
    Key: storageKey,
    ContentType: "image/webp",
    ContentLength: size,
  });
  const uploadUrl = await getSignedUrl(r2Client(config), command, { expiresIn: 120 });
  return { uploadUrl, publicUrl: `${config.publicUrl}/${storageKey}`, storageKey };
}

export async function deleteR2Object(storageKey: string): Promise<void> {
  if (!storageKey.startsWith("content/") || storageKey.includes("..")) return;
  const config = readR2Config();
  if (!config) return;
  try {
    await r2Client(config).send(new DeleteObjectCommand({ Bucket: config.bucket, Key: storageKey }));
  } catch {
    // Ảnh đã gỡ khỏi thư viện. Lỗi xóa file trên R2 không chặn thao tác.
  }
}
