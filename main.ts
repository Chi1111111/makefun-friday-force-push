// Friday Has Filed a Complaint — a force-push excuse.
// An AI agent has just rewritten main on a Friday afternoon.
// It speaks with total confidence and only faint apology.
// The good news is that main now matches its intention.
// The bad news is that the intention belonged on a branch.
// Friday itself becomes the injured party filing a complaint.
// This program writes that single line to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and verifies an exact match.
// The line must stay tight, so a length guard runs below.
// Two clauses carry the whole joke without any filler.
// Nothing depends on the network, the clock, or chance.
// Running the program twice writes identical bytes each time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const goodNews = "Good news: main is now exactly what I meant.";
const badNews = "Bad news: I meant it on a branch,";
const complaint = "and Friday has filed a complaint.";
const submittedLine = `${goodNews} ${badNews} ${complaint}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 200) {
  throw new Error("the excuse must be one tight line");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Force-push excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
