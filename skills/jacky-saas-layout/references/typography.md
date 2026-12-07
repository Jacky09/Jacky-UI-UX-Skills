# Fallback typography

Use this scale when the application has no typography system. An adopted UI kit or visual profile supplies its own type roles. The [ready-to-use stylesheet](../assets/typography.css) works with system fonts and can use a single custom font for both headings and interface text.

## Enable the scale

Copy `typography.css` into the application's styles. Load it after the reset and before component and theme overrides. Add `saas-type` to the body for the whole application, or to a container for one feature.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Access requests</title>
    <link rel="stylesheet" href="./typography.css">
  </head>
  <body class="saas-type">
    <h1>Access requests</h1>
    <p class="saas-lead">Review requests waiting for approval.</p>
  </body>
</html>
```

Once the application has loaded its font, set its family name on the same container. The system stack works without this declaration.

```css
.saas-type {
  --saas-font-ui: "My Sans", system-ui, sans-serif;
}
```

Headings inherit the UI family by default. Set `--saas-font-heading` for a separate heading face or `--saas-font-mono` for technical text. Choose a font with the scripts and digits the product uses. Supply regular (400), medium (500), semibold (600) and bold (700) as static faces or a variable range. For a family with fewer weights, map `--saas-weight-regular`, `--saas-weight-medium`, `--saas-weight-semibold` and `--saas-weight-bold` to the available faces. Load an italic face if the product uses emphasis.

## Heading scale

Native `h1` through `h6` receive these styles. Sizes below assume a 16 px root. The CSS uses relative units so reader font preferences apply. H1 and H2 scale between the listed sizes as the viewport changes.

| Level | Typical use | Size | Line height | Weight |
|---|---|---:|---:|---|
| H1 | Page title | 28–36 px | 1.15 | Bold |
| H2 | Major section | 24–28 px | 1.2 | Bold |
| H3 | Subsection | 20 px | 1.3 | Semibold |
| H4 | Nested section | 18 px | 1.3 | Semibold |
| H5 | Smaller nested group | 16 px | 1.4 | Semibold |
| H6 | Deepest subsection | 14 px | 1.4 | Semibold |

Use the heading level that fits the document outline. Set the visual role independently when a compact component needs it. For example, `<h2 class="saas-h4">Billing details</h2>` remains a second-level heading. The six visual classes run from `.saas-h1` to `.saas-h6`.

## Text and data roles

| Role | Class or native element | Size / line height | Default weight |
|---|---|---:|---|
| Introductory text | `.saas-lead` | 18 px / 1.5 | Regular |
| Body, descriptions | Scope default or `.saas-body` | 16 px / 1.5 | Regular |
| Secondary text, field hint or error | `.saas-small` | 14 px / 1.5 | Regular |
| Caption, timestamp metadata | `.saas-caption` | 12 px / 1.5 | Regular |
| Field label | `label` or `.saas-label` | 14 px / 1.4 | Medium |
| Button or compact control text | `button` or `.saas-control` | 14 px / 1.4 | Medium |
| Editable field value | Text input, `select`, `textarea` or `.saas-input` | 16 px / 1.5 | Regular |
| Table column or row header | `th` or `.saas-th` | 13 px / 1.4 | Semibold |
| Table cell | `td` or `.saas-td` | 14 px / 1.5 | Regular |
| Amount, percentage, date or time for comparison | Add `.saas-number` to an existing role | Inherits | Inherits |
| Prominent metric | `.saas-metric` | 28 px / 1.2 | Semibold |
| Count or badge value | `.saas-count` | 12 px / 1.5 | Semibold |
| Code, shortcut, technical identifier | `code`, `kbd`, `samp` or `.saas-code` | 14 px / 1.5 | Regular, monospace |

Use `strong` for importance and `em` for emphasis. For visual styling, combine a role with `.saas-regular`, `.saas-medium`, `.saas-semibold`, `.saas-bold` or `.saas-italic`. For example, `<td class="saas-number saas-semibold">1,245.50</td>` keeps the cell size while emphasizing a subtotal. Use native links for navigation. Color, focus, error treatment, and spacing come from the component theme.

The number, metric and count roles request tabular figures from the selected font. Right-align columns of comparable amounts, including their headings, under the [table alignment rules](tables.md#t3-header-and-rows). Keep locale-specific separators, signs and units. Use the mono role when character-by-character reading matters, such as a device ID.

Check a long heading in the product language, a column with positive and negative amounts, and a count changing from 9 to 10. Verify wrapping at a narrow width, text at 200%, and the actual font's glyphs, weights and tabular digits. A native input's intrinsic width grows with its font. Let the form component constrain the field to its container, for example with `box-sizing: border-box` and `max-inline-size: 100%`.
