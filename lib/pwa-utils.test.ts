import test from "node:test";
import assert from "node:assert/strict";
import { isIOSUserAgent, isStandaloneMode } from "./pwa-utils";

test("isIOSUserAgent detects iPhone, iPad, and iPod user agents", () => {
  assert.equal(
    isIOSUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)"),
    true
  );
  assert.equal(
    isIOSUserAgent("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)"),
    true
  );
  assert.equal(
    isIOSUserAgent("Mozilla/5.0 (Linux; Android 14; Pixel 8)"),
    false
  );
});

test("isStandaloneMode detects installed PWA state", () => {
  assert.equal(isStandaloneMode(true, false), true);
  assert.equal(isStandaloneMode(false, true), true);
  assert.equal(isStandaloneMode(false, false), false);
  assert.equal(isStandaloneMode(false, undefined), false);
});
