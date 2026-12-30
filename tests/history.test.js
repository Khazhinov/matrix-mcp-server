import test from "node:test";
import assert from "node:assert/strict";
import { ensureMinimumEventCount, ensureHistoryBefore } from "../dist/matrix/historyPagination.js";
import { processMessage } from "../dist/matrix/messageProcessor.js";

test("pagination stops at the target or the end of history", async () => {
  const events = [];
  const room = { getLiveTimeline: () => ({
    getEvents: () => events,
    getPaginationToken: () => events.length < 3 ? "more" : null,
  }) };
  const client = { scrollback: async () => {
    const timestamp = 30 - 10 * events.length;
    events.unshift({ getTs: () => timestamp });
  } };
  await ensureMinimumEventCount(client, room, 1);
  assert.equal(events.length, 1);
  await ensureHistoryBefore(client, room, 20);
  assert.equal(events.length, 2);
  await ensureMinimumEventCount(client, room, 10);
  assert.equal(events.length, 3);
});

test("an encrypted event without a session stays marked undecryptable", async () => {
  const result = await processMessage({
    getType: () => "m.room.encrypted",
    getSender: () => "@alice:example.com",
    getTs: () => 1000,
  }, {});
  assert.equal(result.undecryptable, true);
  assert.match(result.text, /@alice:example.com/);
});
