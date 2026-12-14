# Battery Verdict

A phone battery on its last 3% delivers one brutally honest verdict
on its owner's life choices, in a single line of 25 words or fewer.

The program is dependency-free Node (TypeScript run as-is). It holds
the verdict as a constant, self-checks the gate before writing
(1-200 characters, single line, at most 25 words, exactly the
56-character line), and writes it with no trailing newline to
`/output/entry.txt`. For local testing, set `ENTRY_OUTPUT` to another
path and run:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```

Output is deterministic: every run writes the same 56 bytes.
