// Run: node tests/suggest.test.js
// Tests the serverless function without calling the real AI (fetch is replaced by a fake).
const assert = require("node:assert/strict");
const { handler, parseSuggestions } = require("../netlify/functions/suggest.js");

let visitorNumber = 0;
// Every call comes from a new "visitor", so the rate limiter does not interfere.
const post = (body, ip = `visitor-${++visitorNumber}`) => ({
  httpMethod: "POST",
  headers: { "x-nf-client-connection-ip": ip },
  body: JSON.stringify(body),
});
const fakeAi = (text, ok = true) => async (url, options) => {
  fakeAi.lastCall = { url, options };
  return { ok, text: async () => "fake error body", json: async () => ({ choices: [{ message: { content: text } }] }) };
};

(async () => {
  // parseSuggestions: valid, wrapped in text, broken, invalid items, too many
  assert.deepEqual(parseSuggestions('[{"goal":"A","firstStep":"B"}]'), [{ goal: "A", firstStep: "B" }]);
  assert.equal(parseSuggestions('Sure! [{"goal":"A","firstStep":"B"}] Enjoy').length, 1);
  assert.deepEqual(parseSuggestions("no json here"), []);
  assert.deepEqual(parseSuggestions('[{"goal":"A"},{"x":1},5,null]'), []);
  assert.equal(parseSuggestions(JSON.stringify(Array(9).fill({ goal: "g", firstStep: "s" }))).length, 4);

  // wrong method, missing key, bad body, missing topic
  assert.equal((await handler({ httpMethod: "GET" })).statusCode, 405);
  delete process.env.GROQ_API_KEY;
  assert.equal((await handler(post({ topic: "css" }))).statusCode, 500);
  process.env.GROQ_API_KEY = "test-key";
  assert.equal((await handler({ httpMethod: "POST", body: "{broken" })).statusCode, 400);
  assert.equal((await handler(post({ topic: " " }))).statusCode, 400);

  // success: key goes only in the header to the AI, never into our answer
  global.fetch = fakeAi('[{"goal":"Learn flexbox","firstStep":"Build a navbar"}]');
  const ok = await handler(post({ topic: "css", existingGoals: ["Learn JS"] }));
  assert.equal(ok.statusCode, 200);
  assert.equal(JSON.parse(ok.body).suggestions[0].goal, "Learn flexbox");
  assert.equal(fakeAi.lastCall.options.headers.Authorization, "Bearer test-key");
  assert.ok(!ok.body.includes("test-key"));

  // very long topic is cut to 80 characters before it is sent
  await handler(post({ topic: "x".repeat(500) }));
  const sent = JSON.parse(fakeAi.lastCall.options.body).messages[1].content;
  assert.ok(sent.length < 200);

  // AI errors and unusable answers become 502
  global.fetch = fakeAi("[]", false);
  assert.equal((await handler(post({ topic: "css" }))).statusCode, 502);
  global.fetch = fakeAi("I cannot help");
  assert.equal((await handler(post({ topic: "css" }))).statusCode, 502);
  global.fetch = async () => { throw new Error("offline"); };
  assert.equal((await handler(post({ topic: "css" }))).statusCode, 502);

  // rate limit: the 11th request in a minute from one visitor is refused, another visitor is not
  global.fetch = fakeAi('[{"goal":"A","firstStep":"B"}]');
  const codes = [];
  for (let i = 0; i < 11; i++) codes.push((await handler(post({ topic: "css" }, "same-visitor"))).statusCode);
  assert.deepEqual(codes, [...Array(10).fill(200), 429]);
  assert.equal((await handler(post({ topic: "css" }, "another-visitor"))).statusCode, 200);

  // a very large body is refused
  assert.equal((await handler(post({ topic: "css", junk: "x".repeat(6000) }))).statusCode, 413);

  console.log("suggest function: all checks passed");
})().catch((e) => { console.error(e); process.exit(1); });
