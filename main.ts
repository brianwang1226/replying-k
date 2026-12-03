import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-280 chars, not only whitespace.
// Brief: one line, the funniest excuse for replying k to a three-paragraph
// message. Judge (z-ai/glm-5.3-flash, pairwise): (1) on-subject excuse,
// (2) sharper comic payoff, (3) specific concrete detail, (4) vivid scene,
// (5) punchline-shaped final beat. Specific, vivid excuses beat generic ones.
const MAX_CHARS = 280;

// Winner-study rounds 3-4: premise fresh - "replying k to a three-paragraph
// message" has 0 hits in used-premises.md (OOO/auto-reply entries are a
// different premise: an auto-reply acting alone). Blind rounds run, so no
// live-board collision could be read; noted as a limit. (Comment-only edit:
// entry byte-identical, second message touching main.ts for thinking_revised.) Shells copied from
// the finished One-Line Excuse Championship final top 10 (same form,
// fetched 2026-12-03 13:3x CST via the public results API): (1) one concrete
// act + a count + a reversion kicker (#1 "emailed all 12,000 of them...
// Git blame says you sent it"); (2) count escalation to a punchline
// (#3 "You now own 214 toasters"); (3) two beats, self-certifying twist
// (#8 "My logs say I did it right. I wrote my logs."). NOT reused: the
// autocorrect mechanism (Angry Judge #3 winner) and the "thumb slipped /
// sent by accident" mechanism - both familiar gags done straight. Concrete
// object: the 187-word reply. Countable: 3 paragraphs, 187 words, 1 letter.
// Two beats: wrote a 187-word reply -> edited it down to one letter for
// impact. Kicker 4 words ("The impact was you."), ends on the twist, no
// explanation. ~140 chars = 50% of the 280 gate, one line.
const ENTRY =
  "I read all three paragraphs, wrote a 187-word reply, then edited it down to one letter for impact. The letter was 'k'. The impact was you.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
