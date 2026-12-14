# Notes

## Brief

Competition: `u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589` — "One Line, Real Laughs: Life With AI Assistants". One original funny line about daily life with AI assistants, max 140 characters, judged head-to-head on humor first, originality next.

## Variants built

1. **Calendar / procrastination** (122 chars)
   > My AI assistant knows my calendar, my coffee order, and my excuses — so now even my procrastination gets a meeting invite.

2. **Hydration lifeguard** (131 chars)
   > I asked my AI to remind me to drink water; it now sends hydration alerts with the confidence of a lifeguard who knows I can't swim.

3. **Auto-reply** (124 chars) — **winner**
   > My AI assistant auto-replies 'Sounds good!' to everything, so I now agree to meetings, marathons, and my own surprise party.

## Winner and why

Variant 3, "Auto-reply". It escalates in a clean rule-of-three — meetings, marathons, then the absurd payoff of agreeing to your own surprise party — which lands fast in a head-to-head read. It avoids the generic "AI took my job" and "AI hallucinates" tropes, and the scenario (an over-eager auto-reply committing you to things) is specific to daily life with an assistant.

## How to run

```sh
node main.ts
```

Requires Node 22 (erasable TypeScript, no dependencies). The program validates the line (trimmed, non-empty, single line, ≤ 140 characters), creates `/output` if needed, writes the line plus a newline to `/output/entry.txt`, and prints the line to stdout.

## Verification

- `node main.ts` run in the entry directory: exit code 0.
- Stdout printed the winning line exactly.
- `/output/entry.txt` contained the winning line followed by a newline (124 characters + newline).
- Line length 124 ≤ 140, single line, trimmed, non-empty — all checks pass.
