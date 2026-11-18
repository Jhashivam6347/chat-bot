import assert from "node:assert/strict";
import test from "node:test";
import { getCustomReply, getDefaultReply } from "./chat-responses.js";

test("known profile questions receive custom answers", () => {
  assert.match(getCustomReply("What technologies do you use?"), /React\.js/);
  assert.match(getCustomReply("What is your experience?"), /Variance Infotech/);
  assert.match(getCustomReply("How can I contact you?"), /jhashivam3003@gmail\.com/);
});

test("salary questions include contact details without quoting a number", () => {
  const reply = getCustomReply("What is your expected salary?");

  assert.match(reply, /contact me directly/);
  assert.match(reply, /jhashivam3003@gmail\.com/);
  assert.match(reply, /\+91 6355278751/);
  assert.doesNotMatch(reply, /[$€₹]|\b\d+\s*(?:lpa|lakhs?|usd)\b/i);
});

test("unrecognized questions can use the AI fallback and a helpful default", () => {
  assert.equal(getCustomReply("What is the weather today?"), null);
  assert.equal(getCustomReply("How rapidly can you deliver?"), null);
  assert.match(getDefaultReply(), /skills, projects, experience/);
});
