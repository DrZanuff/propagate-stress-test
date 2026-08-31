import assert from "node:assert/strict";
import { buildLabel } from "../src/build-label.mjs";
import { config } from "../src/config.mjs";
import { healthStatus } from "../src/health.mjs";

assert.equal(typeof config.track, "string");
assert.equal(config.greeting.length > 0, true);
assert.equal(typeof config.featureFlag, "boolean");
assert.equal(healthStatus(), "ok");
assert.match(buildLabel(), /^track:/);
