import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, it } from "node:test";
import { getRepoRoot, resolveRepoPath } from "../helpers/paths.ts";

describe("paths helper getRepoRoot", () => {
  it("resolves repository root containing package.json regardless of CWD", () => {
    const root = getRepoRoot();
    assert.equal(fs.existsSync(resolveRepoPath("package.json")), true);
    assert.equal(fs.existsSync(root), true);
  });
});
