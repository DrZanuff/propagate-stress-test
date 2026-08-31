import assert from "node:assert/strict";
import { config } from "../src/config.mjs";
import { auditLabel } from "../src/audit.mjs";
import { healthStatus } from "../src/health.mjs";

assert.equal(typeof config.track, "string");
assert.equal(config.greeting.length > 0, true);
assert.equal(typeof config.featureFlag, "boolean");
assert.equal(auditLabel(config.track), `audit:${config.track}`);
assert.equal(healthStatus(), "ok");
