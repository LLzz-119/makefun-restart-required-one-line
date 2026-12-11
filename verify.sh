#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/restart-out
MAKEFUN_OUTPUT_DIR=/tmp/restart-out node main.ts
f=/tmp/restart-out/entry.txt
lines=$(wc -l < "$f")
chars=$(wc -m < "$f")
# wc -m counts the trailing newline, so the line itself is chars-1
echo "lines=$lines chars_including_newline=$chars"
test "$lines" -eq 1
cat "$f"
