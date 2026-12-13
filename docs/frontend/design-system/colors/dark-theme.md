# Dark theme

## Theme values

| Role | HEX |
|---|---|
| Canvas | `#0B1724` |
| Main surface | `#122638` |
| Raised surface | `#1A3449` |
| Primary text | `#F4F8FC` |
| Secondary text | `#C3D2E0` |
| Muted text | `#A5B7C7` |
| Brand blue | `#106EBE` |
| Accent mint | `#0FFCBE` |
| Link | `#75C2FF` |
| Control border | `#6F879A` |
| Focus | `#75C2FF` |

## Usage

- Use the deep navy canvas for the app background.
- Use the slate-blue surface for cards and content panels.
- Use raised surface for dialogs, menus, and layered content.
- Use off-white primary text and blue-grey supporting text.
- Use `#75C2FF` for ordinary links; the base brand blue is not the default dark-theme text link.
- Use mint for primary high-emphasis action backgrounds and selected/progress accents. When mint is used as a background, use dark ink `#102A43` as its text colour.
- Use mint graphics only where their contrast against the adjacent surface has been checked. The design-system lint rule still prohibits mint as text.
- Use the control border token for visible boundaries.

## Avoid

- Base brand blue as ordinary text on a dark surface unless the specific pairing is separately checked.
- Dark ink text on dark surfaces.
- White text on mint.
- Mint body text, placeholder text, or small icons treated as text.
- Using a dark-theme colour token in the light theme without checking its actual rendered background.
