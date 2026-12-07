# Specialized compositions

Use these recipes when the work calls for them; they do not establish product features or data contracts. Compose them from the application's existing components and permissions. Apply the shared shell, drawer, control, and feedback guidance separately.

## Inbox and list-detail workspaces

Use a split view for repeated selection while retaining the surrounding list. Give the list its search and local filters; give the selected record its own header, content or history, and available actions. An empty detail explains how to select or create an item. A related-record drawer preserves the selection and returns focus to its trigger.

Long history scrolls in the detail region. Keep a composer reachable without covering the last item or focused control. On narrow screens, show one pane at a time with a clear back path, or keep a split only if both panes remain usable. Preserve selection, query, list position, and unsent drafts where the product supports them.

For message streams, distinguish the author, content, time, and confirmed delivery state. Typing, pending, sent, confirmed, failed, and unknown outcomes are distinct when supported; retain the body on failure and offer retry only where the operation allows it. Date and unread markers belong in the stream and must reflect data, not imply individual receipt. When older entries are prepended, retain the reading anchor and offset. Follow new entries automatically only when the reader was already at the end; otherwise offer a clear way to reach them. Avoid interruptive announcements.

Attachments and code blocks can be content within a record. Distinguish file selection, upload, processing, and completion; a preview does not prove a successful upload. Preserve code whitespace and line breaks and provide a usable overflow strategy. These surfaces do not create a transport, execution, or storage capability.

## Calendar and agenda

Use a calendar when dates and their spatial relationship are the work object. Shared period and scope controls govern both the calendar and its agenda or detail region. Selecting a date or range updates the corresponding region with a visible selection; an empty range is a valid result, distinct from a loading failure.

Let the calendar own any two-dimensional scrolling. At narrow widths, stack calendar and agenda or provide an accessible focused-date path while retaining readable dates and keyboard navigation. Display scheduling constraints only when they represent real domain data.

## Ordered workflows and questionnaires

Use a vertical sequence for prescribed steps, conditions, waits, or outcomes. Show the order and scope of each action; put insertion controls at their actual insertion points. Inline expansion should preserve surrounding context and focus. Reordering needs a named keyboard or menu alternative to dragging. Identify errors at the affected step or workflow and preserve incomplete edits through recoverable failures. On narrow screens keep the sequence vertical and move secondary actions into an accessible menu.

For a sequence of questions, keep the prompt, choices, and associated validation together. Use controls appropriate to one answer, multiple answers, or free text. A completed step is not necessarily a saved response or a completed workflow. Keep the current question, progress, and available navigation visible on small screens; preserve entered answers and focus when moving between steps.

## Product summaries and media

Choose the composition around the decision: an identity summary combines a name with relevant attributes and ownership; an item summary can combine media, price or other primary value, and availability; a segment summary can combine share, a small number of meaningful statistics, and an action. Show absent or inapplicable values explicitly rather than inventing a substitute. Keep related metrics, amounts, quantities, units, and their definitions consistent with the data.

A primary card link and secondary actions are separate targets. A passive line item or statistic should not acquire a fake click target. Retain the identity and primary value when layouts compress; let supporting metadata wrap or move to a second line. Do not hide decision-critical availability, rating, or context merely to fit a compact variant.

When descriptive text shares a row with an independent rating or status, reserve space for the indicator and its value together. Let the description take the remaining width and wrap. Check a long description at a narrow width with the same rating still visible.

For image editing, connect choose, replace, and remove actions to the actual media input. A local preview or changed draft is distinct from a saved result. Show preparation and errors without presenting a failed image as uploaded; use a meaningful fallback when image loading fails. Preserve the crop and readable controls across sizes, and keep drafts scoped to the current record.

Use the product's authorized storage for private media. Keep preview contents and private URLs out of persistent browser state, logs, and bundled sample assets unless the product explicitly requires and permits that use.

## Reference widgets

A ranked row relates its label, value, and proportion to the same entity. Keep selection distinct from focus; static rows remain static. Sorting or updating a list should preserve item identity and focus. A funnel shows ordered stages with values and proportions using a stated common basis; its stage completion does not imply completion of the whole process.

A linked map, ranking, and detail region should share the same selection and make the selected entity clear in each region. A metric hero may pair a prominent value with a series, comparison, and target only where those belong to the chosen metric and period. Provide an accessible way to select data points when selection changes the detail; hover alone is insufficient. Adapt dense visualizations with readable labels, useful scrolling, or an equivalent detail view.

An expandable help item keeps its question and answer together, with an explicit trigger and optional real link. A topic tile can expose a label and count when the count belongs to that topic. These compositions should not turn decorative surfaces into controls.

For preference tiles with previews, keep the depicted option recognizable in every host theme. Expose one selected value and a separate keyboard focus. For task and transaction rows, show actions and statuses supported for that record. A missing owner or related entity has no link. Distinguish a requested or approved transaction from a settled one.

## Evidence, stages, and history

Build domain-specific summaries from the application's actual facts. Distinguish a current state from the freshness and provenance of its evidence: an old observation is not automatically a current state, and unknown or stale data is not success. Show meaningful timestamps, source or quality information when available, and explain limitations without manufacturing backend states. Separate an active condition from the quality of the data describing it.

An operation trace presents ordered steps with their own pending, running, completed, failed, or unknown outcomes as supported. A completed step does not prove that the entire operation or its downstream outcome completed. Preserve prior facts when a later step fails; expandable details should not collapse or steal focus on updates.

A timeline presents historical facts in their supplied order and time. Distinguish intention, recorded decision, command, and observed outcome when the domain supplies them. A historical record does not establish a current capability. Keep dates, titles, details, and full identifiers available on small screens; inserting new history must not pull a reader away from the item being studied.
