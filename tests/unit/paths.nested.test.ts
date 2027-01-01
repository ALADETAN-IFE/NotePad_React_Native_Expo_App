import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { resolveFixturePath, resolveRepoPath } from "../helpers/paths.ts";

describe("paths helper nested resolution", () => {
  it("resolves nested repo and fixture paths consistently", () => {
    const expected = path.join(resolveRepoPath("tests", "fixtures"), "sample.json");
    assert.equal(resolveFixturePath("sample.json"), expected);
  });
});
