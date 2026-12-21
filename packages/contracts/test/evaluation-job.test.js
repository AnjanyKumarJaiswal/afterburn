import assert from "node:assert/strict";
import test from "node:test";
import Ajv from "ajv";
import job from "../fixtures/v1/evaluation-job.json" with { type: "json" };
import schema from "../schemas/v1/evaluation-job.schema.json" with { type: "json" };

const validate = new Ajv().compile(schema);

test("the example job carries a run ID", () => {
  assert.equal(validate(job), true);
  assert.equal(validate({}), false);
  assert.equal(validate({ runId: " " }), false);
});

test("the queue cannot carry snapshot data alongside the ID", () => {
  assert.equal(validate({ ...job, snapshot: {} }), false);
});
