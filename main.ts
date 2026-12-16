// Writes a reusable cold email formula (subject lines, opener, CTA, follow-ups) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });

const formula = `COLD EMAIL FORMULA (fill every {brace} from the prospect's site or LinkedIn; send the rest as written)

SUBJECT LINES — pick one, all under 50 characters:
1. {Company}: {outcome} without {cost}?
2. {First}, saw {Company} {trigger}
3. Can {Company} hit {goal} by {quarter}?

OPENER (1-2 sentences)
Hi {First} — saw {Company} {trigger: hiring, launch, new market}. {Product} helps {role} {outcome} without {cost}; {customer} got {result} in {timeframe}.

CALL TO ACTION (one ask)
Open to a 15-minute call {day}? Reply with a time and I'll send the invite.

FOLLOW-UP 1 (day 3, if no reply)
Hi {First} — circling back on {outcome}. I can send a 2-minute teardown of how {customer} got {result}. Worth a 15-minute call this week?

FOLLOW-UP 2 (day 7)
Hi {First} — closing the loop. If {outcome} isn't a priority, tell me and I'll stop. If it is, reply with a time and I'll send the invite.
`;

// trimEnd drops the template's trailing newline, then one newline is added back exactly once.
const text = formula.trimEnd() + '\n';
writeFileSync(`${outDir}/entry.txt`, text, 'utf8');
