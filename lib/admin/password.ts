import { scrypt, timingSafeEqual } from "node:crypto";

// OWASP's scrypt baseline: N=2^17, r=8, p=1 (128 MiB).
export const SCRYPT_OPTIONS = { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
export const PASSWORD_HASH_PATTERN = /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/;

export async function verifyPassword(password: string, encoded: string): Promise<boolean> {
  if (!PASSWORD_HASH_PATTERN.test(encoded)) return false;
  const [, salt, expected] = encoded.split("$");
  const actual = await new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, SCRYPT_OPTIONS, (error, key) => error ? reject(error) : resolve(key));
  });
  return timingSafeEqual(actual, Buffer.from(expected, "hex"));
}
