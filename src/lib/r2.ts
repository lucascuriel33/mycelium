export interface UploadResult {
  key: string;
  url: string;
}

interface R2Env {
  BUCKET: R2Bucket;
  R2_PUBLIC_URL: string;
}

function resolveR2(): R2Env {
  const { getCloudflareContext } = require("@opennextjs/cloudflare");
  const ctx = getCloudflareContext({ async: false });
  return {
    BUCKET: ctx.env.BUCKET as R2Bucket,
    R2_PUBLIC_URL: (ctx.env.R2_PUBLIC_URL as string) || "",
  };
}

function generateKey(folder: string, filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() || "bin";
  const id = crypto.randomUUID();
  return `${folder}/${id}.${ext}`;
}

export async function uploadToR2(
  file: File,
  folder: string
): Promise<UploadResult> {
  const { BUCKET, R2_PUBLIC_URL } = resolveR2();
  const key = generateKey(folder, file.name);
  const arrayBuffer = await file.arrayBuffer();

  await BUCKET.put(key, arrayBuffer, {
    httpMetadata: { contentType: file.type || "application/octet-stream" },
  });

  const url = R2_PUBLIC_URL ? `${R2_PUBLIC_URL}/${key}` : `/${key}`;
  return { key, url };
}

export async function deleteFromR2(key: string): Promise<void> {
  const { BUCKET } = resolveR2();
  await BUCKET.delete(key);
}

export function urlToKey(url: string): string {
  const { R2_PUBLIC_URL } = resolveR2();
  if (R2_PUBLIC_URL && url.startsWith(R2_PUBLIC_URL)) {
    return url.slice(R2_PUBLIC_URL.length + 1);
  }
  return url.replace(/^\//, "");
}
