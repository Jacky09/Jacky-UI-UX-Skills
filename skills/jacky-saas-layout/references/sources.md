# Primary sources

Public examples informed information hierarchy and region placement. These links are optional background, not dependencies or instructions to adopt a particular library.

| Source | Relevant context |
|---|---|
| [Untitled UI dashboards](https://www.untitledui.com/react/components/dashboards) | Shell, scope, metrics, and analytical sections |
| [Untitled UI settings pages](https://www.untitledui.com/react/components/settings-pages) | Categories, form sections, and units of saving |
| [Untitled UI informational pages](https://www.untitledui.com/react/components/informational-pages) | Collections, entity pages, and specialized workspaces |
| [Untitled UI tables](https://www.untitledui.com/react/components/tables) | Collection headers, toolbars, rows, selection, footers, compact actions, and row menus |
| [Untitled UI utility buttons](https://www.untitledui.com/react/components/utility-buttons) and [ButtonUtility source](https://github.com/untitleduico/react/blob/main/components/base/buttons/button-utility.tsx) | Example-specific API: xs/sm sizes and secondary/tertiary variants; the basic table explicitly uses xs/tertiary |
| [Untitled UI dropdowns](https://www.untitledui.com/react/components/dropdowns) and [Table source](https://github.com/untitleduico/react/blob/main/components/application/table/table.tsx) | DotsButton and TableRowActionsDropdown; readable operation names in a menu |
| [Untitled UI drawers](https://www.untitledui.com/react/components/drawers) | Header/body/footer and context preservation |
| [Untitled UI tabs](https://www.untitledui.com/react/components/tabs) | Underline pattern; this library names Underline and Line as separate variants |
| [shadcn-vue tabs](https://www.shadcn-vue.com/docs/components/tabs) and [example registry variants](https://github.com/unovue/shadcn-vue/blob/dev/apps/v4/styles/reka-sera/ui/tabs/index.ts) | Library-specific mapping of underline to line and segmented to default; API names vary across kits |
| [Reka tabs](https://www.reka-ui.com/docs/components/tabs) | Headless semantics, trigger/content relationships, selection, and keyboard interaction |
| [CSS table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/table-layout) and [overflow-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap) | Native content sizing, auto versus fixed layout, and wrapping continuous tokens |
| [Untitled UI section headers](https://www.untitledui.com/react/components/section-headers) | Title/count/actions, tabs, and section separation |
| [Material Web buttons](https://github.com/material-components/material-web/blob/main/docs/components/button.md) | Outlined medium emphasis and filled tonal intermediate emphasis |
| [Carbon button guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines) | Library-specific secondary/tertiary rules and group emphasis |
| [Untitled UI button hierarchy](https://www.untitledui.com/components/buttons) | Bordered secondary as a primary alternative; terminology differs across kits |
| [shadcn-vue button](https://www.shadcn-vue.com/docs/components/button) and [dialog](https://www.shadcn-vue.com/docs/components/dialog) | Variant API examples and contextual button choices |
| [Material Design 3 Snackbar](https://m3.material.io/components/snackbar/overview) and [Material Snackbar API](https://developer.android.com/reference/com/google/android/material/snackbar/Snackbar) | Brief bottom notifications, one at a time, with an optional action |
| [React Spectrum Toast](https://react-spectrum.adobe.com/v3/Toast.html#auto-dismiss) and [Reka UI Toast](https://www.reka-ui.com/docs/components/toast) | Timer behavior, keyboard access, focus, and alternatives to transient actions |
| [Understanding WCAG 2.2 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) and [Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) | Programmatic announcements and untimed alternatives |

Numeric defaults, applied-filter summaries, tab layout, filter-mode decisions, L6 button choices, the [T4 row-action menu rule](tables.md#t4-selection-and-actions), and acceptance criteria are this skill's own recommendations. A source link does not establish backend support or verification of every responsive, interactive, or accessibility state. The package does not reproduce library assets or implementations.

## Selection controls

| Source | Relevant context |
|---|---|
| [VA.gov Design System select](https://design.va.gov/components/form/select#choosing-the-right-component-for-the-task) | Single-choice starting ranges, exceptions for long labels or descriptions, and grouping checkbox lists with more than 15 options. |
| [U.S. Web Design System select](https://designsystem.digital.gov/components/select/) and [combo box](https://designsystem.digital.gov/components/combo-box/) | Select for roughly 7–15 options in limited space, search for longer lists, and implementation checks for assistive technology. |
| [GOV.UK Design System radios](https://design-system.service.gov.uk/components/radios/#inline-radios) | Inline radios for two short options and vertical stacking on small screens. |
| [Carbon form patterns](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) and [dropdown guidance](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines) | Vertical groups, considering a select-list variant above five options, and filtering long multi-select lists. |
| [Visa Product Design System multiselect](https://design.visa.com/components/multiselect/usage/) | Visible checkboxes for a short list and a searchable multi-select when space or scrolling makes it harder to scan. |
| [Fluent 2 segmented control](https://fluent2.microsoft.design/components/ios/core/segmentedcontrol/usage) | Compact labels, a single horizontal row, and an iPhone-specific starting limit of five segments. |

The [selection ranges](controls.md#choosing-selection-controls) combine these sources into defaults for this skill. Evaluate label fit, comparison, and available search with the project's components.
