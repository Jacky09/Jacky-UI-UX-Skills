# Jacky UI/UX Skills

`jacky-saas-layout` helps AI agents build and review SaaS screens with the application's existing UI kit. It covers layout, component choice, responsive behavior, and the states users encounter from loading through completion or recovery. The skill has no runtime dependencies and works across frameworks.

## What the skill covers

| Area | Guidance |
| --- | --- |
| Application layout | Navigation, headers, two levels of tabs, alignment, responsive overflow, and action hierarchy. [Layout](skills/jacky-saas-layout/references/layout.md) |
| Forms and overlays | Input and selection controls, date ranges, validation, grouped settings, drawers, and focus on close. [Controls](skills/jacky-saas-layout/references/controls.md) · [Drawers](skills/jacky-saas-layout/references/drawers.md) |
| Tables and collections | Search and filters, column sizing, row actions, a persistent bulk-action bar, pagination, and empty results. [Tables](skills/jacky-saas-layout/references/tables.md) |
| Dashboards and workflows | Shared period filters, summary metrics, charts with accessible values, entity pages, and guided processes. [Page recipes](skills/jacky-saas-layout/references/pages.md) · [Compositions](skills/jacky-saas-layout/references/compositions.md) |
| Feedback and states | Loading, errors, empty states, and snackbars for confirmed changes, with one summary per bulk operation. [Data and feedback](skills/jacky-saas-layout/references/data-and-feedback.md) |
| Typography | An optional type scale and stylesheet for applications that need one. Use the application's own font. [Fallback typography](skills/jacky-saas-layout/references/typography.md) |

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

The tables map Radix components to UX guidance in the skill. **Covered** means there is a rule for choosing or using the component. **Partial** means related guidance exists and a component-specific decision remains open. **Gap** means a dedicated recipe is missing. Use your UI library's documentation for its API.

### Radix Primitives

Of the 30 components, 23 are covered, five are partial, and two are gaps. The five utilities are listed separately. [Radix Primitives catalog](https://www.radix-ui.com/primitives/docs/components)

| Coverage | Components | Skill guidance |
| --- | --- | --- |
| Covered | Accordion, Collapsible, Dropdown Menu, Menubar, Navigation Menu, Tabs | Disclosure, commands, navigation, and tabs. [Navigation and menus](skills/jacky-saas-layout/references/controls.md#navigation-menus-and-tabs) |
| Covered | Avatar, Progress, Separator | Identity, measurable progress, and grouping. [Atoms and actions](skills/jacky-saas-layout/references/controls.md#atoms-and-actions) |
| Covered | Checkbox, Label, One-Time Password Field (Preview), Radio Group, Select, Slider, Switch, Toggle, Toggle Group | Labels, validation, entry, and selection. [Form controls](skills/jacky-saas-layout/references/controls.md#form-controls) |
| Covered | Alert Dialog, Dialog, Popover, Tooltip | Confirmation, modal focus, and contextual information. [Commands and overlays](skills/jacky-saas-layout/references/data-and-feedback.md#commands-and-contextual-information) · [Focus and closing](skills/jacky-saas-layout/references/drawers.md#d3-focus-closing-and-context) |
| Covered | Toast | Placement, timing, announcements, and handling of confirmed changes. [Snackbars and toasts](skills/jacky-saas-layout/references/data-and-feedback.md#snackbars-and-toasts) |
| Partial | Context Menu, Hover Card | Keyboard and touch alternatives are covered. Dedicated trigger and preview recipes are open. [Contextual information](skills/jacky-saas-layout/references/data-and-feedback.md#commands-and-contextual-information) |
| Partial | Form (Preview) | Field labels, validation, and saving are covered. Composition with other Radix controls needs a recipe. [Form controls](skills/jacky-saas-layout/references/controls.md#form-controls) · [Settings](skills/jacky-saas-layout/references/pages.md#p2-settings) |
| Partial | Scroll Area, Toolbar | Scroll ownership and collection toolbars are covered. Styled scroll areas and toolbar keyboard groups need specific guidance. [Responsiveness](skills/jacky-saas-layout/references/layout.md#l5-responsiveness) · [Collection toolbars](skills/jacky-saas-layout/references/tables.md#t2-toolbar-and-active-filters) |
| Gap | Aspect Ratio, Password Toggle Field (Preview) | Media ratios and editable password visibility. |
| Partial utility | Accessible Icon, Visually Hidden | Accessible names, decorative icons, and visually hidden table headers. [Atoms and actions](skills/jacky-saas-layout/references/controls.md#atoms-and-actions) · [Row actions](skills/jacky-saas-layout/references/tables.md#t4-selection-and-actions) |
| Utility gap | Direction Provider, Portal, Slot | Directionality, portal integration, and composition with child components. |

### Radix Themes additions

Twenty-two of the 56 catalog entries share names with Primitives and inherit the assessment above. Of the 34 additional entries, 25 are covered, six are partial, and three are gaps. [Radix Themes catalog](https://www.radix-ui.com/themes/docs/components)

| Coverage | Components | Skill guidance |
| --- | --- | --- |
| Covered | Badge, Button, Callout, Card, Icon Button | Status, action hierarchy, grouping, and contextual feedback. [Atoms and actions](skills/jacky-saas-layout/references/controls.md#atoms-and-actions) · [Data and feedback](skills/jacky-saas-layout/references/data-and-feedback.md) |
| Covered | Container, Flex, Grid, Section | Content width, alignment, grids, and responsive sections. [Layout](skills/jacky-saas-layout/references/layout.md) |
| Covered | Data List, Table | Labeled values, columns, and collection behavior. [Entity pages](skills/jacky-saas-layout/references/pages.md#p3-information-page-and-entity) · [Tables](skills/jacky-saas-layout/references/tables.md) |
| Covered | Code, Em, Heading, Kbd, Link, Strong, Text | Typographic roles, keyboard hints, and navigation links. [Typography](skills/jacky-saas-layout/references/typography.md) · [Atoms and actions](skills/jacky-saas-layout/references/controls.md#atoms-and-actions) |
| Covered | Radio Cards, Segmented Control, Tab Nav | Single-choice preview cards, selection of one value, and route navigation. [Compositions](skills/jacky-saas-layout/references/compositions.md) · [Form controls](skills/jacky-saas-layout/references/controls.md#form-controls) · [Navigation and menus](skills/jacky-saas-layout/references/controls.md#navigation-menus-and-tabs) |
| Covered | Skeleton, Spinner, Text Area, Text Field | Loading feedback, text entry, and field states. [Controls](skills/jacky-saas-layout/references/controls.md) · [Feedback](skills/jacky-saas-layout/references/data-and-feedback.md#choose-feedback-that-matches-the-situation) |
| Partial | Box, Inset, Theme | General layout and theming rules apply. Neutral wrappers, edge-to-edge content, and theme scope in portals need dedicated guidance. [Layout](skills/jacky-saas-layout/references/layout.md) |
| Partial | Checkbox Cards, Checkbox Group, Radio | General selection rules apply. Card-based multi-selection, group-level validation, and standalone radio use need examples. [Form controls](skills/jacky-saas-layout/references/controls.md#form-controls) |
| Gap | Blockquote, Quote, Reset | Quotation styles and resetting browser defaults. |

### Reka UI (Vue)

Use the same UX recipes with the corresponding Reka controls. The general selection and period rules partially cover Listbox and Time Range Field. A visible multi-select list and a paired time input still need dedicated recipes. [Listbox](https://www.reka-ui.com/docs/components/listbox) · [Time Range Field](https://www.reka-ui.com/docs/components/time-range-field)

## Validate the package

```shell
node scripts/check.mjs
```

The check validates metadata, English text, relative links and heading anchors, portability, and a complete isolated installation. Skill discovery in the agent interface and visual acceptance of a product screen are separate checks.
