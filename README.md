# office-joke-off-entry

make.fun entry for **The One-Sentence Office Joke-Off** — one original
office-life joke in exactly one sentence, under 200 characters.

## Entry

> I told my boss my workload was a Jenga tower, so he nodded and handed me another block.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Writes the single sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when the variable is unset).
