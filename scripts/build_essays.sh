#!/usr/bin/env sh

mkdir -p public/essays

cp artifacts/essays/*.pdf public/essays/ 2>/dev/null || true
cp artifacts/essays/*.png public/essays/ 2>/dev/null || true

for md in artifacts/essays/*.md; do
  base=$(basename "$md" .md)
  pandoc "$md" -o "public/essays/${base}.epub" --toc --metadata lang=en --split-level=1
done
