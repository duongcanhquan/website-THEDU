import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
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

export async function presignWebpUpload(
  size: number,
): Promise<{ uploadUrl: string; publicUrl: string } | null> {
  const config = readR2Config();
  if (!config) return null;

  const client = new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
  const key = `content/${crypto.randomUUID()}.webp`;
  const command = new PutObjectCommand({
    Bucket: config.bucket,
    Key: key,
    ContentType: "image/webp",
    ContentLength: size,
  });
  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 120 });
  return { uploadUrl, publicUrl: `${config.publicUrl}/${key}` };
}
