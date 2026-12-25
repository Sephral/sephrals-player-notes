import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { hasTag, noteSearchText, storedTags, tagKey, tagOptions } from "../scripts/utils.js";

/** Foundry's translation with one of the module's language files. */
function speak(lang) {
  const texts = JSON.parse(readFileSync(new URL(`../lang/${lang}.json`, import.meta.url), "utf8"));
  globalThis.game = { i18n: { lang, localize: (key) => texts[key] ?? key, has: (key) => key in texts, translations: texts } };
}

test("a built-in tag typed in the language of the GM is not offered twice", () => {
  speak("de");
  const options = tagOptions(["Schuld", "geheimnis", "Versprechen", "debt", "Drachenkult"]);
  const labels = options.map((entry) => entry.label);
  assert.equal(new Set(labels.map((label) => label.toLowerCase())).size, labels.length);
  assert.deepEqual(options.filter((entry) => entry.label === "Schuld").map((entry) => entry.value), ["debt"]);
  assert.ok(labels.includes("Drachenkult"));
});

test("the filter finds a note however its tag was written", () => {
  speak("de");
  assert.equal(tagKey(" SCHULD "), "debt");
  assert.equal(tagKey("debt"), "debt");
  assert.equal(tagKey("Drachenkult"), "drachenkult");
  assert.ok(hasTag(["Schuld"], "debt"));
  assert.ok(hasTag(["debt"], "debt"));
  assert.ok(hasTag(["Drachenkult"], "drachenkult"));
  assert.ok(!hasTag(["Belohnung"], "debt"));
  assert.ok(!hasTag(undefined, "debt"));
});

test("the search knows a tag by the name on screen and by its key", () => {
  speak("de");
  const text = noteSearchText({ title: "Fährmann", body: "", tags: ["debt"] });
  assert.ok(text.includes("schuld"));
  assert.ok(text.includes("debt"));
});

test("typed tags are stored by their key, own ones as typed", () => {
  speak("de");
  assert.deepEqual(storedTags(["Schuld", "debt", "Drachenkult"]), ["debt", "Drachenkult"]);
  speak("en");
  assert.deepEqual(storedTags(["Debt", "Dragon cult"]), ["debt", "Dragon cult"]);
});
