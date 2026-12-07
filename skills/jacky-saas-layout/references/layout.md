# Shared layout and headings

## L1. Shell and navigation

```text
App shell
├─ Primary navigation
└─ Main
   ├─ Application context: workspace / account / global actions
   └─ Page container
      ├─ Breadcrumbs when hierarchy is needed
      ├─ Page header: title + description | page actions
      ├─ Page tabs when the page has peer sections
      └─ Content sections
```

Primary navigation switches work areas; tabs switch peer views within an area. Do not expose one route both in a sidebar and as required tabs. Keep the workspace/account selector at shell level; place a table-specific filter beside its table.

On desktop, use the project's existing sidebar or top navigation. On narrow screens, adapt navigation instead of scaling down the whole page. The selected area and menu entry point remain clear. Long navigation scrolls its content; account and footer remain reachable.

When the shell offers a one-click light/dark switch, its icon, accessible name, and tooltip describe the theme the click will activate. Keep this action available in the compact navigation and respect reduced motion when swapping icons.

## L1a. Two tab levels

Use the kit's established tab treatments for the two scopes. When it offers several treatments without a page convention, use an underline for the primary level and a segmented treatment for the secondary level. The scope being switched determines the level.

| Level | Use when | Placement and treatment |
|---|---|---|
| Primary | Peer main views of one page | Below the page header and before the toolbar and content; Underline: transparent surface, active tab marked with an underline |
| Secondary | Local views inside a section, form, or drawer | Beside the local heading and controlled content; the UI kit's existing segmented/default treatment |

**Tabs that divide a page into subsections occupy their own band across the full content width.** That band contains tabs only: no trailing actions, including buttons or overflow menus. Place page actions in the page header and section actions in the relevant section header or action bar. The band matches the content container width; the UI kit determines individual trigger dimensions.

For the primary underline treatment, let the active indicator meet a divider that spans the band. Keep the divider across the content area when the triggers scroll. Use the kit's native tab border or separator.

Create a secondary level only for a real local group of views. Use one treatment consistently within a level; a filter or form-value switch remains a ToggleGroup/Select according to its meaning. Use link navigation for routes and Tabs for interchangeable panels, with an accessible group name and trigger/content association.

Use the project's UI kit for the concrete component and API. Its colors, typography, radii, keyboard behavior, and visual variants remain the source of truth; `Underline` and `segmented` describe roles, not prescribed API names.

Check both levels in light and dark themes: Underline keeps a line without selected-tab fill, a segmented border, or shadow; visible focus remains. At narrow widths, the tab list has its own accessible overflow according to L5. Check selected state, arrow-key and Home/End behavior supplied by the kit, access to each full label, and correspondence with its content.

## L2. Container and geometry

The following are starting defaults when the project has no equivalent layout tokens. They do not prescribe dimensions inside Button/Input components or the product theme.

| Role | Default without an established token |
|---|---|
| Page horizontal padding | 16 px narrow, 24 px medium, 32 px wide |
| Open sidebar width | 256 px; use a rail only in an established collapsed mode |
| Regular content maximum width | 1440 px, with the header and sections sharing a left edge |
| Large-section gap | 24–32 px |
| Header → tabs/content gap | 24 px |
| Related-block gap | 16 px |
| Action-group gap | 8 px |

Main must shrink: use `min-width: 0`; grids use `minmax(0, 1fr)`, and flex content uses `flex: 1` with shrink enabled. Long strings must not expand the shell. Use natural height and local scrolling; `100vh` with clipped content is unsuitable for a long form.

A wide analytical table may exceed the regular maximum width. Apply that exception deliberately to its container; the header and toolbar retain their shared alignment. A card marks an independent semantic block. Use one outer surface per section and express nested grouping through spacing and the selected kit's separator. See [P2](pages.md#p2-settings) for when an independent setting may use an outline.

## L2a. Form alignment

**Layout rule: one horizontal inset owns each form surface.** The title and description, field labels, the outer edges of controls, groups, and validation, and footer contents share the same two vertical alignment lines. Set that inset once in the surface composition. If a Sheet/Drawer Header or Footer has kit padding, use that as the surface inset or neutralize it at composition before adding the body; do not add its default padding to a body-wrapper inset. Keep the UI kit's internal control padding unchanged.

Align row dividers and setting outlines to the shared form edges. Nested blocks keep a meaningful inner inset after the shared outer line; their content does not redefine the surface edge. On narrow widths, retain the line while `min-width: 0` lets labels, values, and actions wrap. A long form has one `min-height: 0` vertically scrollable body, with the final field, validation, focus target, and footer actions reachable above safe areas and the on-screen keyboard.

## L2b. Record pickers

Name the field in the user's vocabulary. Use the same recognizable record label in individual and bulk flows. If a name is missing or shared, add a safe distinguishing attribute that also appears in the details. For example, two records named “North” can show different reference numbers. If their short numbers collide, use a unique displayable reference. A secret or its mask is unsuitable as a distinguishing label.

When an action assigns something to a record, a sole eligible option may be preselected. With several eligible records, require an explicit choice. With none, disable the dependent action. Clear the old choice when its owner or scope changes. Allow long labels to wrap in both the menu and the closed field so the distinguishing part remains readable.

## L3. Page header

Choose the HTML heading level by the document hierarchy. If the project has no type scale, use the [fallback heading sizes](typography.md#heading-scale).

Put one `h1` on the left with an optional description. Place whole-page actions on the right, with supporting actions before the primary one. A count belongs beside its collection heading unless [tabs partition the collection](tables.md#t2-toolbar-and-active-filters). Put entity status beside the name, breadcrumbs above the heading, and tabs below.

The header aligns the top of its text and action group. The text area shrinks and wraps a long title; actions wrap to their own row when they no longer fit. On mobile: title → description → actions. The primary action keeps a readable label; secondary actions may move to the kit's standard menu. Do not make the main action an unnamed icon merely to save width.

When a page is entirely one table, its title/description belong in the page header, while collection actions join its filters under the [action-bar rule](tables.md#t2-toolbar-and-active-filters). With several collections, each has its own section header and action bar. Do not repeat the same heading in an adjacent card.

## L4. Section header

Use `h2` or `h3` according to hierarchy. A description can sit below it. Show a trustworthy count here only when partitioning tabs do not already carry the counts. Align actions for this section to the right. For a searchable collection, use the [collection action bar](tables.md#t2-toolbar-and-active-filters). Put the overflow menu last.

Place section tabs directly below their header and the toolbar below the tabs. Follow the kit's section dividers and the treatment chosen in L1a. Keep header, toolbar, and footer insets consistent within one surface.

## L5. Responsiveness

Base transitions on **available content width**, including sidebar and drawer. Without existing breakpoints, start with 768 px for one-/two-column content and 1024 px for an open sidebar, then test real labels and data. These are defaults, not device detection.

- For collections, compact the action bar first under [T2](tables.md#t2-toolbar-and-active-filters), then change the number of content columns; preserve DOM reading order. Other page actions may wrap under L3.
- Ordinary form field groups become one column on narrow screens. For collection search/filters, use a compact state or a view containing all filters as described by T2.
- A tab list has its own accessible scroll or the kit's standard overflow control; the selected tab remains visible and keyboard-reachable.
- Reduce secondary visual detail only when people can still read it in full. Statuses, errors, and required actions remain available.
- For a calendar/table, retain two-dimensional scrolling in its own region while the rest of the page reflows. A drawer accounts for safe areas and the on-screen keyboard.
- Use a sticky header/footer only when it solves a real long-content problem. Check that it does not hide focus, menus, or the final row; define one clear scroll container.

## L6. Action hierarchy and button treatments

**Layout rule: establish the action's role first, then choose the UI kit's native treatment. For supporting actions, default to an outlined treatment; use a neutral filled secondary treatment only when an additional accent has a specific purpose.** Here primary/secondary describe scenario roles, while `default`, `outline`, `secondary`, and `ghost` are illustrative treatment roles whose actual names come from the project's UI kit.

| Role in the current context | Generic kit treatment | Examples |
|---|---|---|
| Main scenario outcome | Primary (`default` in some kits) | “Create item”, “Save”, “Apply” in a filter panel |
| Supporting action that needs a visible button boundary | Outline | “Cancel” beside Save, “Back”, “Export”, “All filters”, “Refresh” |
| Significant alternative that needs additional neutral emphasis | Filled secondary | “Save draft” beside “Publish”; “Import CSV” as a prominent alternative way to populate a collection |
| Low-emphasis repeated action in an understood context | Ghost | Row menu, close icon, compact reset; refresh where its affordance is already clear |

Use one dominant primary action in the active page/form/panel context; each table row does not create another reason for a primary action. In an action bar with “Create”, search, refresh, and reset remain supporting actions. When search is the page's main scenario, its submit may be primary. The absence of a primary action does not require promoting every other button to filled secondary.

Outline preserves a noticeable boundary without the visual mass of a fill, so it suits repeated controls in a dense toolbar. Choose filled secondary when people need to find a significant alternative or independent neutral action more easily. State that reason; merely being the “second button” or wanting visual variety is insufficient. Visual weight depends on theme and surface: check contrast and competition with the primary action in light and dark using native treatments, without local recoloring. Give like actions in like contexts the same treatment.

Destructive, selected, disabled, and loading states are separate dimensions. For destructive work, use the kit's native danger/destructive treatment and the product's confirmation rules. For a selected mode, use Toggle/ToggleGroup/Tabs and their semantics; for disclosure, use trigger state and `aria-expanded`. A filled secondary treatment alone does not mean “active”. Treatment and icon-only representation are independent; preserve an accessible name, focus, and hit target; see [T2](tables.md#t2-toolbar-and-active-filters).

Treatment examples: form — `[Cancel: outline] [Save: primary]`; publishing — `[Cancel: outline] [Save draft: filled secondary] [Publish: primary]`; collection — `[All filters: outline] | [Refresh: outline icon] [Create item: primary]`, with group boundaries from T2. These are layout recommendations for choosing existing treatments, not universal API values for every UI kit.
