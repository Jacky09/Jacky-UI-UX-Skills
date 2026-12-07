# Page recipes

Read only the section that matches the task. Shell, headings, and spacing are defined in [layout](layout.md); tables are defined in [tables](tables.md).

## P1. Dashboard

```text
Page header: task/overview | actions
Scope + period + filters (when they affect multiple blocks)
Key metrics (when useful data exists)
Primary analytical/operational block
Related sections: chart / list / table
```

A dashboard answers concrete work questions; the main task determines order, not the number of cards. Place shared period and scope above every dependent block; put a local filter in its own block header. Show a metric's unit, period, and comparison meaning. Distinguish zero, no data, unknown, and stale.

For metric grids, start with 3–4 equally weighted blocks in a wide area, 2 in a medium area, and 1 in a narrow area. Primary analysis may occupy 2/3 and secondary analysis 1/3; on narrow screens these become sequential sections. Use one column when no second useful block exists. Height follows content; labels and legends fit.

A metric that filters its current view exposes a pressed state. A metric that opens another view uses a navigation action. Give loading placeholders the same footprint and let long labels and values wrap.

Charts, tables, and metrics use real sources; blocks may load or fail independently. Each collection header sits beside its collection. Do not add invented KPIs, CTAs, cards, or charts merely to fill a grid.

## P2. Settings

```text
Page header
Tabs or local category navigation
Section
├─ Title + description
└─ Fields / preferences
Separator
Next section
Save/cancel for an explicit save unit
```

In a wide container, a section may use two columns: explanation on the left and fields on the right. Start with a 1:2 ratio, a 24–32 px gap, and a practical field width up to 640 px; on narrow screens, explanation goes above fields. Form width aids reading without constraining a neighboring team/billing table.

Every field has an associated label, optional help, and a place for its error. Paired short fields may sit together; long fields get their own row; mobile uses one column. Separate subjects with sections and headings.

Default to the kit’s subtle row dividers between adjacent simple settings. Use an outlined card when one independent setting needs a more visible boundary, for example when a switch and its dependent inputs, help, and validation need to read as one unit. Use one outline around the group and leave child wrappers unbordered. Keep the controls’ own borders and state treatments, and omit dividers that repeat the outline. Apply the same treatment to equivalent settings. Check the edges and spacing against [L2a](layout.md#l2a-form-alignment) and verify that the boundaries remain clear in light and dark themes.

Make the save unit explicit: the whole form or one independent section. Put Save/cancel at its boundary; a sticky footer is suitable for a long form after checking visibility of the final field. Do not show duplicate Save controls for one form in different places unless their behavior is synchronized. Autosave reports saving/saved/error and has a defined recovery model.

When switching categories, closing a drawer, or leaving the page, handle dirty state by product rules. An error does not reset entered values; its message is associated with the field and keyboard-accessible. Show “Saved” only after a confirmed result.

When the server identifies a correctable cause, name it next to the action and give the operator a concrete next step. For example, an existing assignment can be inspected with the current choices still in the form. After a confirmed upload refusal, re-enable file selection. An operation with an unknown outcome follows the product's recovery flow.

Team, integrations, and billing may contain collections—use the table/list recipe rather than forcing them into a standard form layout.

## P3. Information page and entity

For a record list, use [tables](tables.md). For an entity view:

```text
Breadcrumbs (when hierarchy is needed)
Entity header: name + status + brief metadata | entity actions
Tabs (when there are several independent sections)
Primary content | secondary metadata/activity (when useful)
Related collections
```

Give each identifying attribute a primary home in the header or properties. If the view offers Back, return to the originating list with its query and scroll position. On direct entry, use the parent collection as the fallback.

Primary information occupies the available width; show a secondary column only when it has real content. Start with a 2:1 ratio; on mobile, place primary information before secondary. Use a definition list for label/value pairs; do not disguise read-only information as editable inputs.

Metadata has a stable location and clear labels. “Unknown” differs from a missing/not-applicable value; status is textual, not color alone. An entity action belongs in the entity header, while an action on a related collection belongs in its section header.

Calendar, messaging, editor, and inspector are specialized work areas. Preserve their own semantic module and native components; apply the shared shell/header/scope rules, but do not reshape them into a dashboard or table for one template.

## P4. Guided process

For setup or import, use the shared step indicator for upcoming, current, completed, and failed steps. Expose the current step to assistive technology. Only steps that support navigation receive focus. Keep all step labels readable in a narrow form.

In a batch import, let users inspect what the validated input will create or change before they confirm. Keep separate operations, such as creating records and assigning them to groups, independently identifiable. For an asynchronous step, preserve the draft and advance on its confirmed result. A progress indicator must not imply that visiting the last step has applied the changes.
