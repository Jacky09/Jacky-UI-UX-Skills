# Tables, lists, and filters

## T1. Zone order

```text
Page header: page title + description | actions outside the collection (when present)
Page/section tabs (when different views exist)
Section header: collection title + count (when partitioning tabs do not carry counts)
Action bar, one row: [search / frequent filters / apply (for batch) / reset / all filters] | [refresh / export / primary collection action]
Applied filters / summary (when a filter is active)
Table: column header → rows / state
Below table: optional pagination / page-size selector
```

Place collection-specific search, filters, and actions at the top of the same table surface, with a shared inset for the toolbar and rows. Put the title and description above them. Filters shared across several collections sit above those collections. Use the same table composition for comparable registries.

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

When tabs partition or filter entities of the same table, put each count in its tab rather than the collection heading. Request reliable counts for all tabs on entry, including inactive tabs, when existing APIs support them. Show loading and error honestly; use authoritative totals for the applicable scope, never page length. Show a neutral unknown/unavailable value for unsupported totals rather than zero or endless loading; do not change the backend solely for presentation.

## T3. Header and rows

Use the chosen kit's Table/DataTable with semantic headers/cells and an accessible name. Column order is selection, object identity, primary attributes, status/values, actions. Include selection and actions only for real operations. A technical ID yields to a clear name; a date or another identifier may be the main column of a log.

- Align text and text headers to the line start, and comparable numbers to the line end, consistently for header and body. Leave number typography to the kit theme.
- Size columns by their role and expected content under T3a below.
- Start with a row around 48–56 px and horizontal cell padding around 16 px **only when the kit has no established density**. Use compact mode for a real dense-data task; preserve the kit's hit targets and accessibility.
- Sorting works by keyboard and exposes the active direction semantically. Do not add decorative sort arrows without working sorting.
- Give a record one keyboard entry point. Use a real link for a destination. When the row itself opens a detail Sheet, show visible focus, identify it as a dialog trigger, and support Enter and Space on the row. Nested controls retain their own actions. Align inline links with the column heading and adjacent plain text while preserving their focus and target area.
- When a click on unused row space also opens the record, preserve text selection, native link gestures, and actions on related records. Keep row hover continuous across cells and distinct from selection. Underline the identity link on hover or focus without styling the whole row as link text.
- Long content wraps or has a limited preview with access to the full value through a link/detail. A Tooltip is not the only way to read a critical value on touch.

Keep a concise summary in the row. When details would enlarge it, open them in a [side Sheet](drawers.md#d2-scroll-and-actions). Keep actions on a specific value beside that value, outside the record action menu. For a protected code, preserve the product's masking and access rules. Keep reveal, copy, and hide controls inline. Announce a successful copy without adding a row or moving the value.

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

**Row-action column.** Group record actions in the last column and align the group to the right in every row. The visible column heading is optional. When shown, use the localized label “Actions” and align it to the same edge. When hidden, keep the column header accessible to screen readers. Size the column for the widest action group under T3a. In a native table, keep the cell as `table-cell` and right-align its inner group. The identity link and selection retain their T3 roles.

**Bulk-action bar.** While rows remain selected in the active collection, keep the bar visible in the viewport throughout page and table scrolling. Default to an overlay anchored at the bottom of the viewport. Keep the selection count, available bulk actions, and a way to clear selection reachable by keyboard and touch. Clearly distinguish selection on this page from selection across all results. Offer selection across all results only with backend support. The header checkbox reflects its partial state. After a query or page change, selection follows the project's accepted model.

Preserve row geometry and position the bar clear of safe areas and fixed mobile navigation. For an overlay, reserve space at the end of the relevant scroll container for the bar's current height and bottom offset. The last row, pagination, and focused controls must be reachable and visible above the overlay. Showing the bar or updating its count preserves focus. If a focused bulk action disappears, restore focus to a meaningful control in the collection. Verify scrolling and focus at the top and bottom of a long table, including on narrow screens with wrapped actions.

**Row-action buttons.** Use icon-only buttons from the kit in its smallest accessible size and ghost style. Choose icons from the project's icon pack. Count the record operations available to the user on that row. The selection checkbox, identity link and collection toolbar have separate roles.

- **One to three operations.** Show each as a separate icon button in the row.
- **Four or more operations.** Keep the primary and one supporting operation visible, followed by a `dots-vertical` button (the vertical ellipsis from the project's icon pack). Put the remaining operations in its dropdown. Each menu item pairs an icon with a readable action label.
- **No operations.** Leave the action cell empty and preserve column alignment.

Give every icon button an accessible name and preserve the kit's hit target. Show tooltips for direct actions on hover and keyboard focus. Name the menu trigger for its record, for example “More actions for Record A”. Open the menu on pointer hover and keep it open as the pointer moves into the list. Also support click, tap, Enter and Space. Escape closes the menu and returns focus to the trigger. Use the kit's menu positioning to keep all items reachable. Activating a button or menu item runs only its own action.

Delete and other dangerous actions may use the kit's subdued red destructive foreground on the row icon or menu item. Keep it legible in both themes and name the operation explicitly in its accessible name or menu label. Preserve the product's confirmation and cancellation behavior. A bulk or dangerous action identifies its object and scope. A selection bar may replace the usual toolbar only if that toolbar stays visible throughout scrolling and the query and clear-selection control remain available.

## T5. Pagination and states

Below any table, place only optional pagination and page-size selection; put explanations, tips, informational blocks, and summaries in their relevant context instead. Keep navigation within the same width area and usable on mobile. A cursor API uses load more/next when there is no full total. Do not draw page numbers or “of N” without data. Load more preserves already loaded rows and the reading position.

States occupy the data area. With an active query, an empty result means no matches; without filters, say there are no available records. An empty database is valid only with reliable knowledge of the whole collection, not due to scope, permissions, or partial loading.

| State | Content |
|---|---|
| Initial load | The kit's skeleton preserves the table outline |
| Refreshing | An indicator and consistent presentation of the previous result |
| Empty collection | What will appear here + available create/import when allowed |
| No matches | A reason tied to the filter + reset/change conditions |
| Error | Clear message + retry; filters and entered values are preserved |
| No access | An availability explanation without placeholder create/action |

For a confirmed empty collection, center a decorative illustration, a short title, and one permitted action inside the collection surface. A collection with its own tab can use this full treatment even inside a record. While the empty state owns the create action, omit its duplicate in the heading or toolbar. Once the first record appears, return the action to its usual location. If that change removes the initiating button, restore focus to its equivalent in the same collection.

Use a compact state for a small summary or a search with no matches. Keep the query visible and offer a reset. Offer only actions that make sense in an archive or read-only scope.

When old rows remain during refresh/error, identify their freshness. Do not present them as a new successful result.

In an activity log, identify the time zone beside each date group. Keep the scope of filters and exports consistent when switching between events and grouped activity. Show an operation's recorded outcome separately from the quality of the observations supporting it.

## T6. Narrow screens

Start with local `overflow-x: auto` around the Table and `min-width: 0` on parents. Header, toolbar, state, and pagination remain within page width. Put the most needed object identity first; secondary fields are available through detail. A card/list representation is allowed when comparison and required actions remain. Do not change table layout solely to avoid scrolling for genuinely two-dimensional data.

Use sticky columns for a real need through the existing DataTable capability. Check readability of the final column, whether menus fit the viewport, Tab, and interaction with scrolling. Global shell horizontal scrolling is a defect.
