const assert = require("node:assert/strict");
const beam = require("../dist/index.js");

assert.equal(typeof beam.dispatchBeam, "function");
assert.equal(typeof beam.runQflushBeam, "function");

(async () => {
  const result = await beam.runQflushBeam({
    type: "gogeta",
    source: "repo:/",
    target: "cortex:/encode"
  });

  assert.equal(result.ok, true);
  assert.equal(result.type, "fusion");
  console.log("beam smoke test passed");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
