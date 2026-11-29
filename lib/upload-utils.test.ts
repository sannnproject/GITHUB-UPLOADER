import test from "node:test";
import assert from "node:assert/strict";
import {
  arrayBufferToBase64,
  buildTargetPath,
  detectSingleRootPrefix,
  isIgnoredZipEntry,
} from "./upload-utils";

test("arrayBufferToBase64 encodes UTF-8 text correctly", () => {
  const bytes = new TextEncoder().encode("Hello GitHub!");
  assert.equal(
    arrayBufferToBase64(bytes.buffer),
    Buffer.from("Hello GitHub!").toString("base64")
  );
});

test("isIgnoredZipEntry filters macOS metadata entries", () => {
  assert.equal(isIgnoredZipEntry("__MACOSX/foo.txt"), true);
  assert.equal(isIgnoredZipEntry("folder/.DS_Store"), true);
  assert.equal(isIgnoredZipEntry(".DS_Store"), true);
  assert.equal(isIgnoredZipEntry("src/index.ts"), false);
});

test("detectSingleRootPrefix strips single top-level directory", () => {
  const prefix = detectSingleRootPrefix([
    { name: "my-project/", dir: true },
    { name: "my-project/package.json", dir: false },
    { name: "my-project/src/app.ts", dir: false },
  ]);
  assert.equal(prefix, "my-project/");
});

test("detectSingleRootPrefix keeps paths when multiple roots exist", () => {
  const prefix = detectSingleRootPrefix([
    { name: "README.md", dir: false },
    { name: "src/app.ts", dir: false },
  ]);
  assert.equal(prefix, "");
});

test("buildTargetPath joins targetFolder and relativePath cleanly", () => {
  assert.equal(buildTargetPath("logo.png", "assets/images/"), "assets/images/logo.png");
  assert.equal(buildTargetPath("/src/index.ts", ""), "src/index.ts");
});
