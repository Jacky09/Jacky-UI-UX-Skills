# Data, visualization, and feedback

Use these patterns when they fit the task and the available data. A design variant is not evidence that an API, action, or state exists. Keep loading, empty, filtered-empty, unavailable, stale, and error distinct; never substitute zero for an unknown value. See the existing references for collection tables, pages, and drawers.

## Summarize and navigate information

On a live overview, show the freshness and limits of the information where they affect interpretation. Include a manual refresh only if it gives the user a distinct operation. Put recovery beside a failed section and omit repeat explanations that add nothing to the displayed status.

- Use a card for a coherent standalone group, an inset surface for subordinate information, and a repeated item for a record with a clear primary action. Avoid decorative metrics and unnecessary nested cards. Static content should not become a keyboard stop.
- Give metrics a value, unit, relevant period, and meaning of change where applicable. A metric that filters a collection communicates its selected state; a link to another destination is navigation, not a selected filter. Preserve full values and distinguish unavailable data from zero.
- Use a timeline for ordered historical facts. Preserve the source timestamps and distinctions between events; do not imply that a past event describes the current state. New entries should not pull someone away from history they are reading. Provide named actions separately from static content.
- A process stepper describes stages: current, completed, and error must remain distinguishable in text as well as color. Make steps interactive only when the workflow supports navigation; static stages need no tab stops.
- Restrict nested scrolling to real overflow. Preserve native keyboard and touch scrolling, keep focused controls visible, and do not clip focus indicators or overlays. Horizontal scrolling is appropriate when the content genuinely needs two dimensions.

## Choose feedback that matches the situation

- Confirm persisted entity changes with a [snackbar](#snackbars-and-toasts). Keep required recovery visible near the affected work.
- Show an empty state only after a successful response establishes absence. Explain no results from filters separately from an initially empty collection, and offer an action only when it is available. Partial or failed responses do not establish emptiness.
- Loading placeholders can reserve the approximate geometry of incoming content. Mark the containing region busy, keep decorative placeholders out of the accessibility tree, and resolve loading into content or an explicit error. Do not present placeholders as real records.
- Announce status updates politely and reserve urgent announcements for urgent problems. Do not steal focus for routine feedback; give retry, dismiss, and undo controls accessible names. Keep messages and actions usable at narrow widths and when the on-screen keyboard is open.
- Represent status with text or another non-color cue as well as color. A stored result, a pending operation, and its confirmed outcome are separate facts when the data contract distinguishes them. Do not retry an operation automatically when its outcome is unknown unless the operation's contract makes that safe.

## Snackbars and toasts

- Show the kit's Snackbar or Toast for every successfully persisted entity change across the app, including creation, updates, deletion, and status changes. For a bulk operation with confirmed changes, show one summary and keep any partial failures visible in context. Keep the result verifiable in the updated list, record, or activity history.
- Keep draft edits, filter changes, and pagination in their usual interaction flows. Reserve mutation success feedback for completed writes. Report rejected or failed writes in context and follow the normal cancellation flow for cancelled operations.
- Associate field errors with their inputs. Keep save failures visible in the affected form or section, preserve the draft, and show recovery there. Give essential information and actions a persistent, untimed path.
- Show one snackbar at a time. Queue separate confirmed operations and suppress repeat notifications for the same operation. Use one concise outcome message, an explicitly named dismiss control, and at most one optional action that is safe to skip. Announce the message once through a polite status region without moving focus. Make the controls reachable by keyboard and support Escape when focus is inside the snackbar. If dismissal removes the focused control, restore focus to the originating control or a meaningful surviving target.
- Use automatic dismissal for short, nonessential messages with an untimed equivalent. Allow at least five seconds and start at six for brief text. This timing is a skill recommendation. Pause the timer on hover, focus within the snackbar, and loss of window focus. Keep a snackbar with an action available until the action or dismissal.
- Prefer a consistent location near the bottom of the viewport. Keep it clear of fixed footers, bulk-action bars, mobile navigation, safe areas, the on-screen keyboard, and focused controls. Follow the kit's overlay order and keep modal feedback within the active layer. Respect reduced motion. Check reflow and access at narrow widths and zoom.

## Commands and contextual information

- Use a menu for a set of commands, a tooltip for brief supplementary explanation, and an interactive popover for a small contextual task. Essential information or actions cannot depend exclusively on hover, right-click, or a long press.
- Provide an explicit, named trigger on touch devices and an accessible keyboard path. Use the keyboard behavior of the chosen menu or popover primitive, return focus to the trigger on close, and keep nested overlays within a coherent stack. Place overlays within the viewport and allow scrolling when needed.
- Tooltips do not contain interactive controls. If a preview is useful on hover, provide an equivalent way to access its content by keyboard and touch. A command palette should identify its scope and show meaningful no-results feedback; do not imply unavailable commands are supported.
- Confirm consequential actions with a clear description of what will happen and a specific action label. Keep the person's context and preserve focus predictably after cancellation or completion.

## Make visual data understandable

- Choose a chart for the comparison or trend the data supports. Show units, time range, legend, and relevant context; provide the underlying values in an accessible form. Color alone must not identify a series or state. Missing observations, zero, loading, and error have different meanings.
- Use a common scale for charts intended for direct comparison. Reserve the plot area while loading. On a narrow screen keep axes, units, and long labels readable, or expose them together in an equivalent data view.
- For interactive charts and maps, provide keyboard and touch access to the same information as pointer hover, with a visible focus indication and a way to dismiss transient details. Expose meaningful labels and values; provide a textual or tabular alternative when navigating every plotted item is impractical. Preserve normal scrolling and zoom gestures. Add selection, filtering, or drill-down only where the product supports it.
- A heatmap compares intensity across two discrete dimensions; a calendar heatmap relates values to dates. Label dimensions, units, and scale, distinguish missing data from zero, and expose each relevant coordinate and value without relying on color or hover. If cells form an interactive grid, use a coherent keyboard model and distinguish focus from any selected or peak indicator.
- Use a segmented meter to communicate parts of one whole, with names and values available in a legend or adjacent text. Use progress for completion of an operation. A zero total, unavailable data, and an error are separate states; do not imply completion from an empty bar. Static graphics need no independent tab stop.
- Preserve reading order and meaningful labels as visualizations resize. Avoid motion that obscures a data change; respect reduced-motion preferences and show final values directly.

## Rearrange work and handle media

- A board groups records by a meaningful category or stage. Dragging must have an equivalent non-drag way to move an item, clear source and destination, and feedback for pending, completed, or failed changes. Preserve keyboard focus and the item identity; do not show a move as saved before confirmation. Touch gestures must coexist with scrolling.
- For upload or photo editing, distinguish local selection and preview from a completed save. Explain accepted files and failures, offer a way to replace or remove the selection where supported, and retain the existing image when a replacement fails. Provide a usable fallback when an image cannot load. Keep transient drafts scoped to the current item and session, and avoid unnecessary persistence of sensitive media.
- A responsive mobile navigation bar should reflect actual destinations. Mark the current route as current, keep an overflow menu's open state separate from the current route, and return focus to its trigger when it closes. Reserve space so navigation does not cover content or focused controls; account for safe areas and the on-screen keyboard.

Across these patterns, preserve existing data and interaction contracts. A mockup or component specimen is not evidence of runtime behavior; verify supported states and actions in the actual implementation.
