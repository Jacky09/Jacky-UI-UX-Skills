---
name: jacky-saas-layout
description: "Build or review SaaS screens with an existing UI kit. Choose components, organize actions and data, and specify responsive, keyboard, loading, empty, and error behavior."
---

# SaaS and application layout

Use the application's existing components to support the task from first load through completion or recovery. Use the host kit's typography, colors, spacing, icons, and interaction primitives. If the project has no type scale, use the bundled [fallback typography](references/typography.md) with its chosen font. A named visual profile applies only when explicitly requested.

## Workflow

1. **Read the context.** Inspect applicable instructions, the current screen, shared shell, and reusable compositions. Identify the user task, available data, primary action, UI kit, and actual API constraints. Finish when each region has a clear responsibility; state missing information and use the defaults below for reversible choices.
2. **Select the recipe.** Start with the guide that covers the decision at hand. Follow the links below only for components present in the task.
3. **Complete the request.** For implementation, reuse components and containers. For review, give specific findings with the location, rule, and smallest correction. For a plan, describe the sequence of regions, desktop/mobile behavior, and states. A request to edit this skill or review a screen does not authorize an unrelated product redesign.
4. **Verify the result.** Apply the acceptance checklist to every changed screen. Distinguish browser observations from source analysis, and report completed checks and remaining limitations.

## Find a rule

| Decision | Guide |
|---|---|
| Page shell, heading, form alignment, record picker, action hierarchy | [Layout](references/layout.md) |
| Ready-to-use type scale, H1 through H6, body text, forms, tables and numbers | [Fallback typography](references/typography.md) |
| Control family, copy or navigate, selection by option count and label length, calendars, menus, tab behavior | [Controls](references/controls.md) · [Choosing selection controls](references/controls.md#choosing-selection-controls) |
| Filter and export scope, rows, bulk actions, pagination, empty collections | [Tables and lists](references/tables.md) |
| Modal or modeless panel, scroll owner, unsaved edits, focus return | [Drawers and sheets](references/drawers.md) |
| Dashboard, settings, entity view, guided setup or import | [Pages](references/pages.md) |
| Overlays, feedback, charts, maps, meters, boards, mobile navigation | [Data and feedback](references/data-and-feedback.md) |
| List-detail, calendar and agenda, workflow editors, linked views, media and history | [Compositions](references/compositions.md) |

## Boundaries

- Use the existing UI kit, including its accessibility, native variants, and theme. Adjust layout at the point of use: width, grid/flex, gap, alignment, and overflow. Keep shared component internals consistent across screens.
- These rules apply across frameworks and platforms. Region names describe roles, not required components or a new library. An existing table, data table, sheet, or drawer can fill the corresponding role.
- Respect product semantics, permissions, scope, saving, export, and supported pagination. A visual example does not establish API support. Use the product's terminology and locale for visible labels.
- Display verified data: distinguish loaded rows from total results and unknown states from success. Add metrics and actions only when their data and behavior exist.
- A documented design state can guide a new implementation. Verify props and supported operations in the current kit and service. Report an accepted design, a behavior found in code, and a behavior exercised in the running product as separate findings when their status differs.
- Preserve values, context, and clear feedback during loading, error, and empty states. Responsive layouts retain filters and the primary action.
- Direct user instructions and adopted application constraints take precedence. Numeric defaults are **starting recommendations of this skill**, not measurements of a reference library. Prefer nearby existing layout tokens and explain material deviations.

## Acceptance

- [ ] One clear page title; section headings follow its hierarchy, and actions belong to the object they affect.
- [ ] Each tab level switches a real scope. Selection, focus, and local overflow work with the keyboard. Use the established tab treatments or the defaults in L1a.
- [ ] Content shares an alignment line; the primary action is recognizable and accessible; filters sit near the results they affect.
- [ ] In [settings forms](references/pages.md#p2-settings), check that row dividers and setting outlines express the setting boundaries and align at narrow widths in both themes.
- [ ] Button variants follow L6: semantic role is distinct from the API name; a neutral filled secondary variant has a concrete emphasis rationale, and equivalent actions use consistent styling.
- [ ] The collection action bar follows [T2](references/tables.md#t2-toolbar-and-active-filters): one row with distinct filter and collection-action groups, a fully labeled primary action, and accessible compact controls. Opening all filters preserves the row's geometry; any wrapping after compaction has a verified reason.
- [ ] Filter mode follows T2: simple conditions and a light query use debounce; many conditions, a separate form, or an expensive query use batch Apply. Draft and applied values are distinct; reset, cancel, and Enter agree with the mode, and stale timers or responses cannot change current results.
- [ ] Check the three- and four-action cases against [T4](references/tables.md#t4-selection-and-actions). Three operations appear as three right-aligned icons. With four, the primary and one supporting action stay visible, and the other two appear in the vertical-dots menu. Verify hover, keyboard and touch access.
- [ ] The [bulk-action bar](references/tables.md#t4-selection-and-actions) stays visible while rows remain selected. Scroll a long table from top to bottom on desktop and mobile. Verify that the last row, pagination, and focused controls can be brought fully into view clear of the bar.
- [ ] At 1440, 1024, 768, and 390 CSS px, headers, toolbars, and drawers remain usable; verify reflow at 320 px and 200% zoom. These are check sizes, not mandatory breakpoints. Horizontal scrolling is limited to genuinely two-dimensional data.
- [ ] T3a/T4 column sizing places row actions together at the right edge; compact fields fit their content, while potentially long fields receive enough flexible space and access to the full text.
- [ ] In [record pickers](references/layout.md#l2b-record-pickers), an operator can distinguish unlabeled records and duplicate names in both the menu and the selected field, including at a narrow width.
- [ ] [Selection controls](references/controls.md#choosing-selection-controls) fit the number of offered and permitted choices. Check the longest real labels in the open and selected states at narrow widths.
- [ ] Keyboard: logical Tab order, accessible names, visible focus. Modal drawers retain and restore focus; modeless panels allow movement between the panel and page. Closing and dirty-state behavior match the chosen model.
- [ ] Tabs that partition one table show scoped counts for all tabs on entry when available. Only pagination and page-size controls belong below the table.
- [ ] Initial loading, errors, empty collections, and filtered results have distinct states. After creating the first record, keyboard focus stays in the collection.
- [ ] Every successfully persisted entity change shows a [snackbar](references/data-and-feedback.md#snackbars-and-toasts), with one summary per bulk operation. Verify a single polite announcement, preserved focus, keyboard dismissal, paused timing, and clearance from bottom controls. Required errors and actions remain available in context.
- [ ] Light/dark modes inherit the UI kit's theme; shared components keep their existing visual treatment.

When the browser, data, or required state is unavailable, identify the specific unchecked item. Source analysis does not replace visual acceptance.

## Provenance and portability

The recipes are independent layout rules informed by public design-system examples and [primary sources](references/sources.md). Library source code, images, and assets are not included. The skill requires no particular framework, backend, repository, tracker, local path, external service, or other skill. Source links are optional background; applying the skill does not require network access.
