# Fonts

Self-hosted with `next/font/local`, so builds never fetch from Google Fonts.

- `InterTight-500-900.woff2`: Inter Tight, variable weight 500–900 (redesign v2).
- `Geologica-500-600.woff2`: Geologica, variable weight 500–600, other axes pinned to their defaults.
- `Onest-400-500.woff2`: Onest, variable weight 400–500.

Source: github.com/google/fonts (ofl/). All three use the SIL Open Font License 1.1.
Subset to Latin, Latin Extended, Cyrillic, Cyrillic Extended, punctuation and currency signs,
with fontTools (`varLib.instancer` for the weight range, `subset` to woff2).
