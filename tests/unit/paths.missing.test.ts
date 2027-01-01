import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readRepoFile } from "../helpers/paths.ts";

describe("paths helper missing file error", () => {
  it("throws descriptive error when target file does not exist", () => {
    assert.throws(
      () => readRepoFile("nonexistent-dir", "missing.txt"),
      /File not found at resolved repo path/
    );
  });
});
