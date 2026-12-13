# WCAG standards for colour

The project's baseline target is WCAG 2.2 Level AA.

## Relevant criteria

- **1.4.3 Contrast (Minimum):** normal text requires at least 4.5:1; large text requires at least 3:1, subject to the criterion's exceptions.
- **1.4.11 Non-text Contrast:** visual information needed to identify UI components and states, and meaningful graphical objects, generally needs at least 3:1 against adjacent colours.
- **1.4.1 Use of Color:** colour must not be the only visual means of conveying information.
- **2.4.7 Focus Visible:** keyboard focus must be visible.

Refer to the official [W3C WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) for normative wording and exceptions.

## Product rules stricter than the minimum

- Mint text is prohibited as a product consistency rule, even where a particular dark-theme pair might technically pass.
- Raw colour values in component classes are prohibited; semantic tokens are required.
- Statuses must have non-colour cues.
- Both themes must be tested.

This document is an engineering guide, not a claim that the whole application is WCAG conformant. Conformance requires evaluation of every relevant page, interaction, state, and content type.
