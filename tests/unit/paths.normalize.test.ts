import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalizePosixPath } from "../helpers/paths.ts";

describe("paths helper normalizePosixPath", () => {
  it("converts Windows backslashes to POSIX forward slashes", () => {
    assert.equal(
      normalizePosixPath("tests\\unit\\paths.normalize.test.ts"),
      "tests/unit/paths.normalize.test.ts"
    );
  });
});
