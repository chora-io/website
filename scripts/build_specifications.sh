#!/usr/bin/env sh

mkdir -p public/specifications

cp artifacts/specifications/*.pdf public/specifications/ 2>/dev/null || true
cp artifacts/specifications/*.png public/specifications/ 2>/dev/null || true

for md in artifacts/specifications/*.md; do
  base=$(basename "$md" .md)
  pandoc "$md" -o "public/specifications/${base}.epub" --toc --metadata lang=en --split-level=1
done
