---
name: jacky-saas-layout
description: "SaaS and application layout: build or review navigation, headers, tabs, tables, filters, dashboards, settings, entity pages, and drawers. Use the existing UI kit; component styling remains its responsibility."
---

# SaaS and application layout

Build a clear, responsive screen structure from the application's existing components. This skill defines **placement, order, container sizing, action hierarchy, and layout behavior**. The existing UI kit and theme define colors, fonts, radii, shadows, icons, and component internals.

## Workflow

1. **Read the context.** Inspect applicable instructions, the current screen, shared shell, and reusable compositions. Identify the user task, available data, primary action, UI kit, and actual API constraints. Finish when each region has a clear responsibility; state missing information and use the defaults below for reversible choices.
2. **Select the recipe.** Always read [layout](references/layout.md), including L6 for button hierarchy and L1a for tabs. For a list or log, read [tables](references/tables.md); for a dashboard, settings, or entity page, read the relevant section of [pages](references/pages.md); for a side panel, read [drawers](references/drawers.md). Combine only the recipes needed for the task.
3. **Complete the request.** For implementation, reuse components and containers. For review, give specific findings with the location, rule, and smallest correction. For a plan, describe the sequence of regions, desktop/mobile behavior, and states. A request to edit this skill or review a screen does not authorize an unrelated product redesign.
4. **Verify the result.** Apply the acceptance checklist to every changed screen. Distinguish browser observations from source analysis, and report completed checks and remaining limitations.

## Boundaries

- Use the existing UI kit, including its accessibility, native variants, and theme. Adjust layout at the point of use: width, grid/flex, gap, alignment, and overflow. Keep shared component internals consistent across screens.
- These rules apply across frameworks and platforms. Region names describe roles, not required components or a new library. An existing table, data table, sheet, or drawer can fill the corresponding role.
- Respect product semantics, permissions, scope, saving, export, and supported pagination. A visual example does not establish API support. Use the product's terminology and locale for visible labels.
- Display verified data: distinguish loaded rows from total results and unknown states from success. Add metrics and actions only when their data and behavior exist.
- Preserve values, context, and clear feedback during loading, error, and empty states. Responsive layouts retain filters and the primary action.
- Direct user instructions and adopted application constraints take precedence. Numeric defaults are **starting recommendations of this skill**, not measurements of a reference library. Prefer nearby existing layout tokens and explain material deviations.

## Acceptance

- [ ] One clear page title; section headings follow its hierarchy, and actions belong to the object they affect.
- [ ] Tabs follow L1a: primary underline, local segmented variant. Page subsection tabs occupy a separate full-width band without trailing actions; the primary level has a full-width divider in addition to its active indicator. Levels serve a real task; selection and keyboard interaction work.
- [ ] Content shares an alignment line; the primary action is recognizable and accessible; filters sit near the results they affect.
- [ ] Button variants follow L6: semantic role is distinct from the API name; a neutral filled secondary variant has a concrete emphasis rationale, and equivalent actions use consistent styling.
- [ ] The collection action bar follows [T2](references/tables.md#t2-toolbar-and-active-filters): one row with distinct filter and collection-action groups, a fully labeled primary action, and accessible compact controls. Opening all filters preserves the row's geometry; any wrapping after compaction has a verified reason.
- [ ] Filter mode follows T2: simple conditions and a light query use debounce; many conditions, a separate form, or an expensive query use batch Apply. Draft and applied values are distinct; reset, cancel, and Enter agree with the mode, and stale timers or responses cannot change current results.
- [ ] Row actions follow [T4](references/tables.md#t4-selection-and-actions): the smallest accessible native size and ghost equivalent; one or two direct actions, three or more entirely in a vertical-dots menu. Accessible names, targets, keyboard/focus, and destructive semantics are preserved.
- [ ] At 1440, 1024, 768, and 390 CSS px, headers, toolbars, and drawers remain usable; verify reflow at 320 px and 200% zoom. These are check sizes, not mandatory breakpoints. Horizontal scrolling is limited to genuinely two-dimensional data.
- [ ] T3a/T4 column sizing places row actions together at the right edge; compact fields fit their content, while potentially long fields receive enough flexible space and access to the full text.
- [ ] Long titles, long cells, many filters, and empty results preserve the layout. Critical values remain available in full.
- [ ] Keyboard: logical Tab order, accessible names, visible focus. Modal drawers retain and restore focus; modeless panels allow movement between the panel and page. Closing and dirty-state behavior match the chosen model.
- [ ] Initial loading, recoverable errors, no available records, and no matches are distinct; selection and pagination have clear scope when present.
- [ ] Light/dark modes inherit the UI kit's theme; shared components keep their existing visual treatment.

When the browser, data, or required state is unavailable, identify the specific unchecked item. Source analysis does not replace visual acceptance.

## Provenance and portability

The recipes are independent layout rules informed by public design-system examples and [primary sources](references/sources.md). Library source code, images, and assets are not included. The skill requires no particular framework, backend, repository, tracker, local path, external service, or other skill. Source links are optional background; applying the skill does not require network access.
