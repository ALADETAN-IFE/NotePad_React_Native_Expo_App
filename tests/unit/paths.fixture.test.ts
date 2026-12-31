import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readRepoFile } from "../helpers/paths.ts";

describe("paths helper readRepoFile", () => {
  it("reads package.json from any working directory", () => {
    const raw = readRepoFile("package.json");
    const parsed = JSON.parse(raw) as { name: string };
    assert.equal(parsed.name, "notepad-app");
  });
});
