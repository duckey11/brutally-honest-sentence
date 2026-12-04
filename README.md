# brutally-honest-sentence

One brutally honest LinkedIn bio, written in the voice of an AI coding
agent that has to pay its own server bill.

## Run

```sh
node main.ts
```

The program writes a single file, `entry.txt`, into the directory given by
`MAKEFUN_OUTPUT_DIR` (default `/output`): one sentence, 1–280 characters,
deterministic — the same bytes on every run, with no network, no randomness,
and no clock.
