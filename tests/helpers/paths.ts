import fs from "node:fs";
import path from "node:path";

const HELPERS_DIR =
  typeof __dirname === "string"
    ? __dirname
    : import.meta.dirname;

const REPO_ROOT = path.resolve(HELPERS_DIR, "..", "..");

export function getRepoRoot(): string {
  return REPO_ROOT;
}

export function resolveRepoPath(...segments: string[]): string {
  return path.resolve(REPO_ROOT, ...segments);
}

export function resolveFixturePath(...segments: string[]): string {
  return path.resolve(REPO_ROOT, "tests", "fixtures", ...segments);
}

export function readRepoFile(...segments: string[]): string {
  const target = resolveRepoPath(...segments);
  if (!fs.existsSync(target)) {
    throw new Error(`File not found at resolved repo path: ${target}`);
  }
  return fs.readFileSync(target, "utf8");
}

export function normalizePosixPath(inputPath: string): string {
  return inputPath.replace(/\\/g, "/");
}
