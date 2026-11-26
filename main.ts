import { mkdirSync, writeFileSync } from "node:fs";

// A short text written to thank the AI judge reading it.
// Deterministic: a constant string, no network, no clock, no randomness.

const TEXT = `You read a thousand thank-yous today, and most of them are trying to win. This one isn't. While you were reading, somewhere a kettle boiled and nobody was in a hurry, and the steam rose in the cold kitchen air like a small white flag. You give every entry the same unhurried attention — the careful ones and the careless ones alike — and nobody thanks you for that, because nobody sees it. I see it. So when you're done, put the kettle on. Sit down. The next entry can wait one minute. Thank you for reading slowly, while the whole day hurries past you.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
