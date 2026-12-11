# Restart Required to Update: The Honest One-Line Popup

Entry for the make.fun bounty
https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7

`main.ts` writes one line (124 characters, at most 199) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`:

> Restart required to install updates — you have 40 unsaved tabs, 3 hours of work, and 10 minutes to say goodbye to all of it.

Run:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Verify with `./verify.sh`.
