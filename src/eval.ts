// Eval harness: run every sample through the extractor and check the fields that
// matter most (email + intent + urgency) against the expected values.
import { readFileSync } from "node:fs";
import { extract } from "./extract.js";

type Sample = { text: string; expected: Record<string, any> };

async function main() {
  const samples: Sample[] = JSON.parse(
    readFileSync(new URL("../data/samples.json", import.meta.url), "utf8")
  );

  let passed = 0;
  console.log("Running extraction eval...\n");
  for (const s of samples) {
    const got = await extract(s.text);
    const e = s.expected;
    const ok =
      got.email === e.email &&
      got.intent === e.intent &&
      got.urgency === e.urgency;
    if (ok) passed++;
    console.log(`${ok ? "PASS" : "FAIL"}  "${s.text.slice(0, 50)}..."`);
    if (!ok) console.log(`      expected ${JSON.stringify(e)}\n      got      ${JSON.stringify(got)}`);
  }
  const score = ((passed / samples.length) * 100).toFixed(0);
  console.log(`\nScore: ${passed}/${samples.length} (${score}%)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
