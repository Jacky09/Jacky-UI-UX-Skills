# Controls: selection and composition

Use the existing UI kit and its actual API. These recipes describe design and interaction intent, not proof that a component supports every state. Choose the simplest family that matches the user's task; preserve the kit's semantics and keyboard model.

## Family index

| Need | Family | Rule |
| --- | --- | --- |
| Symbol or waiting | Icon, Spinner, Progress | Use an icon for meaning, a spinner for unknown duration, and progress for a measurable amount. |
| Identity or annotation | Avatar, Badge, Pill | Use an avatar for identity, a badge for a count, and a pill for a semantic status. |
| Grouping or shortcut | Separator, Kbd | Separate related groups or show an implemented shortcut; neither is an action. |
| Action or destination | Button, IconButton, ButtonGroup, Link, CopyValue | Mutations are buttons; destinations are links; copying is an explicit action. |
| Text or structured entry | Input, Textarea, InputGroup, InputOTP, PinInput, TagsInput | Match the entry model and preserve editing, validation and focus. |
| Selection | Select, NativeSelect, Combobox, Checkbox, Radio, Switch, Toggle, ToggleGroup | Match the selection cardinality and whether the effect is immediate. |
| Exact or bounded value | NumberField, Slider | Prefer direct entry for precision; expose bounds and units. |
| Date or interval | Calendar/Day, Calendar, RangeCalendar, DateTimePicker, PeriodRange | Distinguish day states and define the temporal contract. |
| Route or context | Sidebar/Item, Sidebar, Rail, Topbar, Breadcrumb, Account, Flyout | Preserve route semantics and access at compact widths. |
| Commands or local views | Menu/Item, Menubar, NavigationMenu, Tabs/Item, Tabs | Use menu semantics for commands and tab semantics for local panels. |
| Disclosure | Accordion, Collapsible | Use a named trigger for content that can be hidden. |

## Shared interaction

Keep hover, focus, selected, current and pressed distinct, including their combinations. A visible focus indicator must remain legible on every surface; do not remove an outline without an equivalent indicator. Follow the kit's keyboard behavior for composite widgets. Icon-only actions need accessible names, decorative icons stay out of the tab order, and touch targets may exceed visual bounds without overlapping neighbors. Do not rely on hover, color or motion alone.

Disabled controls do not activate or show misleading press feedback; explain the reason when needed. Readonly content remains readable and selectable where appropriate. Associate labels, descriptions and errors with their controls; preserve entered values after validation failures. Busy actions prevent duplicate activation while retaining their name and exact geometry. Announce meaningful status changes without repeating every animation frame. Reduced motion should show the resulting state immediately.

### Host surfaces and typography

Check controls on the surface where they will actually appear, including selected rows, tinted panels, overlays, and both supported themes. Use the kit's surface, text, border, and focus roles together. Give a low-emphasis field or button a contrasting surface if its outline disappears against the host. An inverse button needs a host distinct from its fill. Apply disabled treatment once. A status keeps its semantic text and marker across surfaces.

Use the kit's heading, interface, and technical text roles. When the application has no type scale, use the [fallback text and data roles](typography.md). Reserve fixed-width type for values that benefit from it. Check real text in the supported languages, with long words and identifiers. Align comparable numbers, including while they update. A monochrome action icon inherits its label's foreground throughout interaction. After swapping icons or images, inspect the rendered asset in each theme.

## Atoms and actions

- **Icon and Spinner.** Inherit the owning control's foreground; keep decorative symbols hidden from assistive technology. Reserve the spinner's slot so loading does not change control width or baseline. Stop waiting on success or failure and provide a concise status.
- **Badge and Pill.** Counts and statuses have different purposes. Preserve zero, unknown and absent values as distinct cases; provide the full count when abbreviated. A static marker is not a button, and a semantic status retains its meaning on different surfaces.
- **Avatar.** Show an image, initials or fallback based on actual content. Retry when the image changes after failure. Presence requires confirmed data. A static avatar has no tab stop; a linked identity has one accessible name.
- **Separator and Kbd.** Choose divider orientation for the composition. Display only shortcuts that actually work; preserve system shortcuts and ordinary text entry.
- **Progress.** Expose the current value and bounds for determinate progress, or an explicit waiting state for indeterminate progress. Completion and error are distinct outcomes; provide a text equivalent without relying on color.
- **Buttons and groups.** Reserve the strongest emphasis for the primary action, use secondary or subtle treatments for supporting actions, and a destructive treatment for destructive actions. A button group joins related actions; it does not imply a toggle selection. Loading retains width, height, padding and baseline, including with long labels and icons.
- **Link and CopyValue.** For a copy-only value, make text and icon one named target. Copy the full original string, preserving leading zeros, even if the display wraps or abbreviates it. If the text links to a destination, keep it navigable and put a separate named copy action beside it. Show and announce success only after the clipboard accepts the value. Keep the layout steady during feedback, allow manual selection on failure, and ignore late results for a previous value.

## Form controls

- **Input, Textarea, InputGroup.** Choose single-line, multiline or a field with meaningful prefix, suffix or action. Reserve space for addons so they cannot cover text; an actionable addon is a separate target. Focus and invalid indication coexist. Readonly remains distinct from disabled; multiline Enter behavior follows the form contract.
- **Select, NativeSelect, Combobox.** Use a discrete selector for a bounded set and a searchable combobox when search or suggestions are useful. Choose a native picker when its behavior fits. Distinguish the active option from the committed selection, preserve input composition, and prevent old search responses replacing newer results. Keep long options and selected values understandable, and constrain the popup to the available viewport. An immutable representation needs an explicit contract where the control has no readonly state.
- **Checkbox, Radio, Switch, Toggle, ToggleGroup.** Checkbox supports independent choices and may be mixed; radio selects one option in a group; switch communicates an immediate binary effect; toggle controls a pressed tool. Use a group only when its selection model is coherent. Keep selected and focus visible together, provide a group name, and ensure the label contributes to the activation target.
- **Radio selection.** The group owns the value. Activating its selected option again keeps it selected. Across default, hover, pressed, focused, and disabled appearances, the selected option keeps its selection mark and every unselected option stays unmarked. Compare both values in each state, including focus after keyboard navigation.
- **Label, Field, FormSection.** Associate each label, description and conditional error with its control. A section groups related fields under a meaningful heading; required, focus, readonly and invalid are distinct concepts. On submission, direct attention to the first error or a navigable error summary without clearing the draft.
- **InputOTP and PinInput.** Use segmented entry only for a fixed-length code with a defined character contract. Support whole-code paste, correction, deletion and an accessible group name. Automatic advancement must not trap focus. A filled code is not proof of successful verification; preserve invalid input unless the contract requires clearing it.
- **NumberField and Slider.** Expose minimum, maximum, step and units; disable unavailable increments at boundaries and explain invalid values. A slider's thumb needs an adequate target, keyboard access and a readable current value. Offer direct entry when pointer selection cannot provide useful precision. Range sliders need distinguishable bounds and thumb names.
- **TagsInput.** Use for genuinely multiple entered values; define delimiters, duplicates and validation. Tags wrap while leaving room for input. Make removal separately named and keyboard accessible; preserve other values when one fails validation, and do not leave removal active while disabled.

## Choosing selection controls

Start with the number of choices the user **may select**. Then count the options **offered** in the current scope and consider whether the user needs to compare them or find a known item. The ranges below are starting points for the skill. Respect the project's established interaction and check the actual labels, available space, and search behavior. [Selection sources](sources.md#selection-controls)

| Task | Starting control | Adjust for the options |
| --- | --- | --- |
| Set one independent on/off value | Checkbox for a value submitted with a form. Switch for an immediately applied setting. | For two named, mutually exclusive answers, use an exclusive choice such as a radio group. |
| Choose one answer from 2–5 options | Visible radio group. | Stack the options when labels wrap, descriptions affect the decision, or the area is narrow. |
| Choose one answer from 6–15 options | Select when space is limited and each option is easy to recognize from its label. | Keep an exposed radio group or use a dedicated picker when users need to compare longer labels, conditions, or descriptions. |
| Find one answer among 16 or more options | Searchable combobox or picker. | Offer search earlier when users know a name or ID. For unfamiliar options, support browsing or meaningful categories as well as search. |
| Change a mode within the same view | Segmented group for 2–5 short options that fit in a single row. | Preserve readable full labels and adequate targets. If the segments do not fit, use vertically stacked choices or a select, depending on whether the options need to be compared. |
| Select several independent values | Start with visible checkboxes for 2–5 options. | With longer sets, keep the list visible while it remains easy to scan. From about 6 options, consider grouping or a compact multi-select when the layout is constrained. Above about 15, start with a grouped list or searchable multi-select. |

For multi-select, specify any minimum or maximum alongside the group label. Keep selected options available for review and removal after results are filtered or the picker is closed. Use a labeled summary or removable items as space permits. Show a group-level error when the count is invalid. Offer Select all when users need to choose the whole scope and the product supports it. Name that scope and show partial selection when only some of its options are selected.

Evaluate rendered label width with real translations, the UI kit's typography, the narrowest supported layout, and zoom. For horizontal controls, measure the longest labels with padding, icons, and selection indicators. If labels need multiple lines or explanatory text, start with a vertical group or a picker whose rows can wrap and show descriptions. Keep the distinguishing part of long or similar names readable in the open list and in the selected value. See [record pickers](layout.md#l2b-record-pickers).

Keep the selection and commit models explicit. A group of command buttons runs actions. A selection group retains the chosen state. Apply the project's [filter model](tables.md#t2-toolbar-and-active-filters) when the selected values change results. Verify keyboard and touch access, focus and selected states, and that long labels can be read before and after selection.

## Calendar and pickers

- **Calendar/Day, Calendar, RangeCalendar.** Distinguish today, selected, outside-month and disabled; focus can coexist with selection. Range start, middle and end must be identifiable without color alone. An empty range has no selected interval, and invalid input should not erase editable boundaries. Use a seven-column day grid with a natural number of weeks. Preserve the kit's day and month navigation, announce the displayed month and selection, and return focus to the trigger when a popup closes.
- **DateTimePicker and PeriodRange.** Make the date, time, zone and interval boundaries explicit according to the actual data contract. Do not silently normalize ambiguous or nonexistent local times or discard precision from unchanged values. Where a picker uses a draft, distinguish Apply from Cancel and do not apply a preset merely by highlighting it. Keep navigation, errors and actions reachable at narrow widths; let multiple calendar panels stack when necessary.

## Navigation, menus and tabs

- **Sidebar/Item, Sidebar, Rail, Topbar.** A route is a link; expansion is a named button with its expanded state. Current parent and current child should remain distinguishable, with focus visible on either. A compact rail must expose names and nested destinations without hover, and folding must not leave hidden tab stops.
- **Breadcrumb, Account, Flyout.** Breadcrumb ancestors link to real destinations; the current location is identified as current. An account trigger is a named action. Do not open an empty flyout; keep nested destinations reachable across pointer gaps and within the viewport. Escape closes the uppermost popup and restores focus to its trigger.
- **Menu/Item, Menubar, NavigationMenu.** Use a menu for commands and its supported checkbox or radio items; use ordinary link semantics for navigation. Follow the kit's arrow, selection and escape behavior for true menus. Keep selected and keyboard-active states distinct, and prevent disabled items from activating. Submenus must remain reachable by touch and keyboard and fit or scroll within the viewport.
- **Tabs/Item and Tabs.** Local tabs connect triggers to panels and follow the kit's tablist keyboard and activation model; route tabs remain links with a current indication. Preserve active plus hover and focus states. An underline should meet the tab strip edge, while a filled active treatment remains distinct on its host surface. Counts follow the tab's active state; semantic statuses retain their own meaning. When tabs overflow, keep every tab reachable and scroll the focused tab into view.
- **Accordion and Collapsible.** Use an accordion for a coordinated set of sections and a collapsible for one disclosure. Triggers are buttons associated with their content and expanded state; hidden content must not retain tab stops. Keep essential restrictions and urgent results visible rather than hiding them by default.
