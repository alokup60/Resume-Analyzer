# Semantic status colours

**Status: Not finalized.**

Brand colours must not be automatically reused as semantic status colours. In particular, mint is the brand accent and must not automatically mean "success".

## Status roles that need a separate palette decision

| Semantic role | Meaning | Required non-colour cue |
|---|---|---|
| Success | An operation or state completed successfully | Text label and/or success icon |
| Warning | Attention or caution is required | Warning label and/or icon |
| Error | An operation failed or input is invalid | Error message and/or icon |
| Information | Neutral explanatory information | Label or information icon |
| Pending | Work is in progress | Status text and progress indication |

## Rules before approval

1. Choose light and dark foreground/background pairs separately.
2. Check normal text at 4.5:1 and meaningful non-text indicators at 3:1.
3. Do not rely on hue alone; labels and icons must convey the state.
4. Ensure the palette remains distinguishable for common colour-vision deficiencies.
5. Review examples in badges, form errors, banners, toasts, tables, and charts.

No HEX values are prescribed here yet. Do not invent status colours in feature components.
