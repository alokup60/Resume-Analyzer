# Button colour rules

## Primary action

- Light theme: brand blue `#106EBE` background with white text `#FFFFFF` (5.26:1).
- Dark theme: mint `#0FFCBE` background with dark ink `#102A43` text (10.94:1).
- Use a clear label describing the action (for example, "Analyze resume").
- Hover, pressed, focus, loading, and disabled states need separate review.

## Secondary action

Use a neutral surface with primary text and a visible control border. Do not make every button blue; reserve the primary treatment for the most important action in a context.

## Destructive action

Use a separately approved semantic danger token. Do not use brand mint or invent a red value locally.

## Prohibited

- White text on mint.
- Mint as button label text on blue for normal-size text.
- Hardcoded HEX/RGB colours in JSX classes.
- Removing the keyboard focus indicator.
