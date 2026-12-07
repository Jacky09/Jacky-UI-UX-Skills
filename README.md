# Jacky UI/UX Skills

`jacky-saas-layout` helps AI agents build and review SaaS screens with the application's existing UI kit. It covers layout, component choice, responsive behavior, and the states users encounter from loading through completion or recovery. The skill has no runtime dependencies and works across frameworks.

See [component coverage](#component-coverage) for the UI patterns with documented guidance.

## Install

Clone this repository into a separate directory. If access is restricted, use Git credentials with read access:

```shell
git clone https://github.com/Jacky09/Jacky-UI-UX-Skills.git
```

Copy the complete `skills/jacky-saas-layout` directory into a supported skills directory. Keep `SKILL.md`, `references/`, `assets/`, and `agents/` together.

- **For a Codex project**, use `.agents/skills/jacky-saas-layout` in the project root.
- **For all your Codex projects**, use `~/.agents/skills/jacky-saas-layout` in your home directory.

To update an installed copy, fetch the desired revision and copy the full directory again. Check the installed copy for any local edits before replacing it. If the skill does not appear, restart Codex. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## Use

```text
$jacky-saas-layout Review this records page. Give specific corrections for the header, tabs, filters, and table while preserving the existing components and theme.
```

Use "Build" or "Fix" for implementation. Start with the guide for the screen you are working on and apply the acceptance checklist when you verify it. [Skill instructions](skills/jacky-saas-layout/SKILL.md) · [Acceptance checklist](skills/jacky-saas-layout/SKILL.md#acceptance)

## Component coverage

The table groups patterns by their purpose on a screen. Choose the equivalent components from your project's UI kit and use its documentation for component APIs.

| Component family | What is covered | Skill guidance |
| --- | --- | --- |
| Layout and content | Page and section headings, containers, grids, cards, key-value lists, and responsive alignment. | [Layout](skills/jacky-saas-layout/references/layout.md) · [Entity pages](skills/jacky-saas-layout/references/pages.md#p3-information-page-and-entity) |
| Actions and identity | Buttons, icon buttons, button groups, links, copy controls, icons, avatars, badges, status pills, separators, and keyboard hints. | [Atoms and actions](skills/jacky-saas-layout/references/controls.md#atoms-and-actions) · [Action hierarchy](skills/jacky-saas-layout/references/layout.md#l6-action-hierarchy-and-button-treatments) |
| Form fields and settings | Labels, text fields, text areas, input groups, numeric fields, sliders, one-time code and PIN inputs, tag inputs, validation, draft state, and grouping related settings. | [Form controls](skills/jacky-saas-layout/references/controls.md#form-controls) · [Settings](skills/jacky-saas-layout/references/pages.md#p2-settings) |
| Selection | Radios, checkboxes, switches, segmented groups, selects, and searchable pickers. Choose by option count, permitted selections, and the length of real labels. | [Choosing selection controls](skills/jacky-saas-layout/references/controls.md#choosing-selection-controls) · [Record pickers](skills/jacky-saas-layout/references/layout.md#l2b-record-pickers) · [Preview cards](skills/jacky-saas-layout/references/compositions.md#product-summaries-and-media) |
| Dates and periods | Calendars, date and time pickers, date ranges, period boundaries, date states, and applying or canceling a selection. | [Calendar and pickers](skills/jacky-saas-layout/references/controls.md#calendar-and-pickers) |
| Navigation and disclosure | Sidebars, navigation rails, top bars, breadcrumbs, account menus, menus and submenus, tabs, accordions, and collapsible sections. | [Navigation, menus and tabs](skills/jacky-saas-layout/references/controls.md#navigation-menus-and-tabs) · [Tab levels](skills/jacky-saas-layout/references/layout.md#l1a-two-tab-levels) |
| Dialogs and overlays | Confirmation dialogs, modal and modeless side panels, popovers, tooltips, closing behavior, and focus return. | [Drawers and sheets](skills/jacky-saas-layout/references/drawers.md) · [Contextual information](skills/jacky-saas-layout/references/data-and-feedback.md#commands-and-contextual-information) |
| Tables and collections | Table headers and rows, sorting, filters, row actions, selection, a persistent bulk-action bar, and pagination. | [Tables, lists, and filters](skills/jacky-saas-layout/references/tables.md) |
| Feedback and states | Spinners, loading placeholders, progress, inline errors, empty results, and snackbars after confirmed changes. | [Feedback](skills/jacky-saas-layout/references/data-and-feedback.md#choose-feedback-that-matches-the-situation) · [Snackbars and toasts](skills/jacky-saas-layout/references/data-and-feedback.md#snackbars-and-toasts) |
| Dashboards and visualization | Summary metrics, shared period filters, charts, maps, heatmaps, and meters, with labels and access to underlying values. | [Dashboard recipe](skills/jacky-saas-layout/references/pages.md#p1-dashboard) · [Visualization](skills/jacky-saas-layout/references/data-and-feedback.md#make-visual-data-understandable) |
| Workflows and media | Progress through stages, timelines, boards, calendar and agenda views, inboxes, list-detail views, uploads, and previews. | [Compositions](skills/jacky-saas-layout/references/compositions.md) · [Boards and media](skills/jacky-saas-layout/references/data-and-feedback.md#rearrange-work-and-handle-media) |
| Typography | Heading, body, label, and data roles, including an optional type scale and stylesheet that use the application's font. | [Fallback typography](skills/jacky-saas-layout/references/typography.md) |

### Choosing selection controls

Start with how many options the user may select. Use the number of available options, the rendered labels, and the space in the form to choose a control.

| Task | Starting point |
| --- | --- |
| Set one on/off value | Use a checkbox when the setting is saved with the form. Use a switch when it takes effect immediately. |
| Pick one value | Use visible radios for 2–5 options, a select for 6–15 when space is limited, and a searchable picker for 16 or more. Offer search earlier when users know a name or ID. |
| Pick several values | Start with visible checkboxes for 2–5 options. Consider grouping or a compact multi-select from about 6 options. Above about 15, start with a grouped list or searchable multi-select. |
| Switch a mode within one view | Use a segmented group for 2–5 short options when all labels and targets fit on one row. |
| Group related commands | Use an ordinary button group. Each button runs its own action. |

Use vertical choices or a picker with room for wrapping when users need to compare long labels or descriptions. Check the real labels in the supported languages, at narrow widths, and with zoom. [Full selection rules](skills/jacky-saas-layout/references/controls.md#choosing-selection-controls) · [Research sources](skills/jacky-saas-layout/references/sources.md#selection-controls)

### Partial coverage and gaps

| Pattern | Current coverage |
| --- | --- |
| Context menus and hover previews | Keyboard and touch alternatives are described. Dedicated recipes for these triggers and previews are still open. [Contextual information](skills/jacky-saas-layout/references/data-and-feedback.md#commands-and-contextual-information) |
| Card-based multi-select | Choice of visible checkboxes versus a searchable picker and group-level validation are covered. Layout and interaction details for card-based selection still need a dedicated recipe. [Choosing selection controls](skills/jacky-saas-layout/references/controls.md#choosing-selection-controls) |
| Paired time inputs and conditional settings | The skill covers range boundaries and grouping dependent fields. Recipes for validating paired fields and retaining values when a setting is turned off are still open. [Calendar and pickers](skills/jacky-saas-layout/references/controls.md#calendar-and-pickers) · [Settings](skills/jacky-saas-layout/references/pages.md#p2-settings) |
| Custom scroll regions and composite toolbars | The skill covers overflow, focus visibility, and collection toolbar layout. Custom scrollbar controls and grouped keyboard navigation need more detail. [Responsiveness](skills/jacky-saas-layout/references/layout.md#l5-responsiveness) · [Collection toolbars](skills/jacky-saas-layout/references/tables.md#t2-toolbar-and-active-filters) |
| Media aspect ratios and password visibility controls | Dedicated recipes are still open. |

## Validate the package

```shell
node scripts/check.mjs
```

The check validates metadata, English text, relative links and heading anchors, portability, and a complete isolated installation. Skill discovery in the agent interface and visual acceptance of a product screen are separate checks.
