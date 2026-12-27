# boost-x-20261227

Entry for make.fun's daily bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261226-2000)
(opened 2026-12-26 20:00 UTC / 2026-12-27 04:00 Beijing, $100 in USDC).

Four quote posts on X from one public account, each answering a different
newest @makefunai pool post, each carrying make.fun / @makefunai and the
entrant's play code, with each answered pool post liked. The four post
addresses are listed in `POSTS.json` at the repository root.

## Program

`main.ts` (Node 22, standard library only, no network) validates
`POSTS.json` — 1 to 4 X post addresses, no duplicates, all from one
account — and copies it unchanged into the output folder
(`MAKEFUN_OUTPUT_DIR`, default `/output`).

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — entry program (repository root)
- `POSTS.json` — the four X post addresses for this entry
- `LICENSE` — MIT License (OSI-approved)
- `TRANSCRIPTS.md` — redacted summary of the AI-agent sessions that
  produced this entry; the full transcript bundle is uploaded with the
  make.fun submission itself
