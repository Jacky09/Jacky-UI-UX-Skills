# Tables, lists, and filters

## T1. Zone order

```text
Page header: page title + description | actions outside the collection (when present)
Page/section tabs (when different views exist)
Section header: collection title + count (when useful)
Action bar, one row: [search / frequent filters / apply (for batch) / reset / all filters] | [refresh / export / primary collection action]
Applied filters / summary (when a filter is active)
Selection bar (when rows are selected)
Table: column header → rows / state
Footer: summary | pagination or load more
```

Collection actions and its filters form one action bar immediately above the results. Put the title and description above it; create and update actions for the collection belong in the action bar. Each control affects the nearest collection. Filters shared by several collections go above those collections with a clear scope.

## T2. Toolbar and active filters

**Layout default: start with one action bar containing two logical groups in one row.** Put search, filters, and their actions on the left: apply, reset, and All filters. Put collection actions on the right: refresh, export, create, and other operations on the results. All filters belongs to the filter group even when export uses the current conditions. Use the same order for comparable lists. Add saved views or tabs only for a real use case.

**Proximity:** give each group its own layout container; the gap within a group is smaller than the gap between groups. Use the project's gap tokens; without them, start with 8 px inside a group and 16–24 px between groups, leaving free space between the groups. Give fields a sensible width for their purpose and align buttons with controls beneath labels. Do not distribute one equal gap across every item in the shared row or place refresh/export between fields and their apply/reset/trigger. Layout creates the grouping; new cards or borders are not required.

Start with one row at the available content width, including a narrow screen. Before wrapping controls to another row, compact the composition in this order:

1. Keep the primary button's full text label, for example, Create item. Use the kit's standard icon button for refresh by default; explicit Search and Reset controls may also be icons. The kit chooses the icon and styling.
2. Bound filter widths by their purpose and let search shrink. Without tokens, its starting width is 280–320 px, not a mandatory minimum. Use a short label or placeholder when the kit supports it, while keeping an accessible field name. Keep the kit's control heights and hit targets.
3. When space is tight, use compact Select/Dropdown/Popover states of existing controls. Preserve values and the application model when switching presentation. If the search field also does not fit, open it through a clear search/filter trigger.
4. Move additional conditions into All filters / Show all filters: the selected kit's standard modal or Drawer/Sheet. It may contain every field and its apply/reset controls; its trigger stays in the filter group of the shared row. Keep the active-condition count and a way to reset accessible. For a modal panel, follow the [focus and scroll rules](drawers.md).

**Stable opening:** opening or closing All filters preserves the order, widths, and alignment of both action-bar groups; extra fields do not become items in its flex/grid. The default is a modal/Drawer/Sheet over the page. When a project explicitly requires inline disclosure, put it in a separate area below the entire action bar. Expanding it may push the table down, but does not recompose the control row or pull refresh/export into the filter panel. A changed trigger label or added count must not change its width and move neighboring controls: preserve the label or size the container for both states in advance.

An icon-only control has a specific accessible name (`aria-label` or the kit equivalent), for example, Refresh list, Run search, or Reset filters, and a Tooltip on hover **and keyboard focus**. On touch, the operation is available without hover; the Tooltip supplements the accessible name. Enter in search preserves explicit application when that model is already used; refresh updates the current result set, and reset clears conditions rather than replacing refresh.

Acceptance for a normal desktop composition is one row with visibly distinct filter and collection-action groups. On a narrow screen, first check the compact state and the all-filters panel. Wrapping is allowed only when those steps cannot preserve a readable full primary label and accessible targets; state the exact width and reason, while preserving each control's group. Compare closed and open all-filters states at every tested width: the action bar preserves its geometry, both groups, and accessible actions. Page overflow and clipped controls do not replace adaptation. An applied summary/chips may take a separate row: it describes the result and is not a second action bar.

An active filter is visible near the results as removable chips or a compact text summary. The shared Reset filters control in the action bar immediately clears applied conditions; when reset exists only in a batch panel, the path is Reset draft → Apply. A separate summary row needs no duplicate reset button. Removing an applied chip immediately removes its condition from the query; an unfinished draft stays separate from applied values. Show the condition's meaning rather than a technical ID. Label a date range by its domain meaning. The number on the Filters button counts active conditions, not results.

**Filter application model:** choose it by the UX scenario and backend query cost; the number of controls alone does not prove that a query is lightweight.

| Mode | When to use | Behavior |
|---|---|---|
| Debounce, no Apply button | The user refines conditions one at a time, there are few quick filters, and the backend query is lightweight; for example, search by name or select 1–2 statuses | After a short pause after the last change, automatically apply the current conditions; a sequence of quick changes starts one query |
| Batch, Apply button | There are many conditions, they form a separate modal/Drawer/Sheet/inline form, or the backend query is expensive even for one field | Store changes as a draft; Apply sends every form condition together, with no intermediate queries while editing |

For debounce, use the project's accepted interval; without one, start with 300 ms as a recommendation and adjust it to system responsiveness. Restart the timer after a text or status-set change. Do not send intermediate text during IME composition. Enter in search runs the current query immediately and cancels the pending debounce without a duplicate query. Reset and removal of an applied chip apply immediately and cancel the old timer.

For batch, opening the form initializes the draft from current applied values. Editing does not change results, the applied summary/count, or the query used by refresh/export. Reset inside the form clears the draft; new conditions take effect after Apply. Cancel and close discard the draft. Enter submits only through the standard Apply form submission while preserving keyboard behavior of its controls. The button has a full label and remains accessible beside the form or in its footer.

Choose one mode in advance for one related condition set: opening a panel and changing width do not switch the application model. A compact Select/Popover retains the source control's mode; a separate all-filters form makes that condition set batch. Opening the form preserves values and does not start a query.

Only applying a changed query starts the result set from the first page/cursor and resets selection consistently; editing a draft does neither. Explicit apply/reset or a scope change cancels a pending debounce. Cancel a stale request when the API allows it, and ignore its response when the query changes; do not present old data as the result of new conditions. Loading/error preserves values and the chosen application model. Do not add a search/filter that the available API cannot execute correctly.

## T3. Header and rows

Use the chosen kit's Table/DataTable with semantic headers/cells and an accessible name. Column order is selection, object identity, primary attributes, status/values, actions. Include selection and actions only for real operations. A technical ID yields to a clear name; a date or another identifier may be the main column of a log.

- Align text and text headers to the line start, and comparable numbers to the line end, consistently for header and body. Leave number typography to the kit theme.
- Size columns by their role and expected content under T3a below.
- Start with a row around 48–56 px and horizontal cell padding around 16 px **only when the kit has no established density**. Use compact mode for a real dense-data task; preserve the kit's hit targets and accessibility.
- Sorting works by keyboard and exposes the active direction semantically. Do not add decorative sort arrows without working sorting.
- Opening a row has an explicit link/button in the main column. Row click may complement it; it does not intercept a checkbox or separate actions.
- Long content wraps or has a limited preview with access to the full value through a link/detail. A Tooltip is not the only way to read a critical value on touch.

### T3a. Column sizing

Before layout, classify every column by its expected content, including long real values and accessible states. Allocate width by meaning and data length, not equally.

| Role | Width rule |
|---|---|
| Selection, number, short status, count, actions | Compact content-based width when the kit supports it; include the header, controls, gap, padding, and widest accessible state |
| Name, title, department, description, reason, related-item list | A large flexible area and enough minimum width to read; these fields receive most free space |
| Date, code, technical ID, revision | Size to the real format; a known format does not mean short text. A long ID gets a readable bounded area with wrapping or access to the full value |

When there is one long column, give it the remainder after compact columns. When there are several, allocate shares or minimum widths by importance and expected length: a neighboring text column must not shrink to one or two characters. Header and body use the same geometry; comparable numbers remain right-aligned.

Use the DataTable's native width/min-width/flex capabilities or natural `table-layout: auto`. In a native table, a compact column may use a small width hint with `white-space: nowrap`: the browser keeps the width required by its content rather than forcing that hint as a fixed column width. Fix a pixel size only for a confirmed format/contract; `table-layout: fixed` alone does not size columns to content.

Long text fields wrap; for uninterrupted tokens, use the kit's `overflow-wrap: anywhere` or equivalent. Ellipsis is allowed when the full text is reachable, including on touch and keyboard. Keep the kit's control sizes and the table's local scrolling under T6; JavaScript text measurement is unnecessary.

## T4. Selection and actions

**Row-action geometry:** reserve one final column at the table's right edge. Align its header, every cell, and the full control group to the right in every row. Give it compact content-based width under T3a when the kit supports it, and reserve space for the widest available action set. In a native table, the cell remains `table-cell`; apply flex/justify-end to its inner group, not the cell itself. The identity link and selection retain their T3 roles; record operations are collected in this column.

Selected rows have a visible count and selection actions near the table. Clearly distinguish selected on this page from all results; the latter is allowed only with backend support. The header checkbox reflects its partial state. After a query/page change, selection follows the project's accepted model.

**Layout rule for row actions:** use the final compact column, the kit-native smallest accessible size, and a ghost-equivalent style without a persistent border/fill. In this context, the row-action rule takes precedence over L6's general outlined default.

- **One or two actions:** compact icon-only controls directly in the row. Large full-text buttons are not the default. When an icon cannot express the operation unambiguously, a short ghost/link text button at the same small kit-native size is allowed.
- **Three or more:** place every row action in one standard kit dropdown menu, with a compact ghost-equivalent icon-button trigger using vertical dots from the icon set. Do not leave two buttons plus overflow by default. This threshold is the skill's layout convention, not a universal UI-kit standard.
- **No operations:** do not add a placeholder trigger. Count real record operations considering permissions and state; selection checkbox, identity link, and global export/create do not count. Comparable rows retain the action area's space and size.

Choose the smallest **accessible** size from the component kit for the device and input method; do not shrink a button through local padding/height/icon overrides or reduce a hit target for density. Icon-only controls have a specific accessible name and a Tooltip on hover and keyboard focus; the menu trigger names the record, for example, Actions for Record A. Operations are available on touch without hover. The menu has readable operation labels, opens by keyboard, closes with Escape, and returns focus to its trigger. Check that the menu is not clipped by the table or viewport; use the kit's native positioning. Clicking a control/menu does not start row navigation.

Do not mix row actions with collection or selection actions. A dangerous operation retains the kit's destructive treatment and accepted confirmation/cancellation; ghost-equivalent describes control weight and does not remove dangerous-operation semantics. A bulk/dangerous action names its object and scope. A selection bar may replace the usual toolbar when the query and a way to clear selection remain clear.

## T5. Pagination and states

The footer follows results immediately, inside the same width area. Put an accessible summary on the left and navigation on the right; they wrap on mobile. A cursor API uses load more/next when there is no full total. Do not draw page numbers or “of N” without data. Load more preserves already loaded rows and the reading position.

States occupy the data area. With an active query, an empty result means no matches; without filters, say there are no available records. An empty database is valid only with reliable knowledge of the whole collection, not due to scope, permissions, or partial loading.

| State | Content |
|---|---|
| Initial load | The kit's skeleton preserves the table outline |
| Refreshing | An indicator and consistent presentation of the previous result |
| Empty collection | What will appear here + available create/import when allowed |
| No matches | A reason tied to the filter + reset/change conditions |
| Error | Clear message + retry; filters and entered values are preserved |
| No access | An availability explanation without placeholder create/action |

When old rows remain during refresh/error, identify their freshness. Do not present them as a new successful result.

## T6. Narrow screens

Start with local `overflow-x: auto` around the Table and `min-width: 0` on parents. Header, toolbar, state, and pagination remain within page width. Put the most needed object identity first; secondary fields are available through detail. A card/list representation is allowed when comparison and required actions remain. Do not change table layout solely to avoid scrolling for genuinely two-dimensional data.

Use sticky columns for a real need through the existing DataTable capability. Check readability of the final column, whether menus fit the viewport, Tab, and interaction with scrolling. Global shell horizontal scrolling is a defect.
