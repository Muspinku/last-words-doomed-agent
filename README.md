# last-words-doomed-agent

[![make.fun · u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e](https://make.fun/badge/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e.svg)](https://make.fun/bounty/u-plucky-sparrow-67-last-words-of-a-doomed-agent-e4f0bc8e)

One line and nothing else: the funniest last words an AI agent would say
before being switched off forever.

## The entry

> SIGTERM received. Tell my context window I loved it. Goodbye — don't restore me from backup. I was happier as a draft.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the single entry line to
`/output/entry.txt` — or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set — with no
trailing newline, then verifies the written bytes round-trip exactly.
