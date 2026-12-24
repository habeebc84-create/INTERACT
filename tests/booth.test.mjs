import { test } from "node:test";
import assert from "node:assert/strict";
import { analyseSpeech, pickTopic, BOOTH_TOPICS } from "../src/lib/booth.ts";

test("too few words returns no fabricated score", () => {
  const result = analyseSpeech("um hello there", 30);
  assert.equal(result.score, null);
  assert.equal(result.fillerCount, 1);
});

test("steady speech scores well and counts fillers", () => {
  const text =
    "Good evening everyone, today I want to talk about courage. Courage is not the absence of fear, it is speaking while your hands still shake. " +
    "Every stage, every classroom, every interview rewards the person who begins. So begin before you feel ready, and let the room catch up with you.";
  const result = analyseSpeech(text, 30);
  assert.ok(result.words >= 45);
  assert.equal(result.fillerCount, 0);
  assert.ok(result.score !== null && result.score >= 70);
});

test("filler-heavy speech is penalised", () => {
  const text = "um like you know um basically like uh actually you know um like basically uh um like you know actually um";
  const result = analyseSpeech(text, 30);
  assert.ok(result.fillerCount >= 10);
  assert.ok(result.score !== null && result.score < 50);
});

test("pickTopic avoids repeating the excluded topic", () => {
  for (let i = 0; i < 50; i++) {
    assert.notEqual(pickTopic("jam", BOOTH_TOPICS.jam[0]), BOOTH_TOPICS.jam[0]);
  }
});
