export function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`missing environment variable: ${name}`);
  return value;
}

export const WHITELIST = new Set(
  (getEnv("WHITELIST") ?? "")
    .split(",")
    .map(id => id.trim())
    .filter(Boolean)
);