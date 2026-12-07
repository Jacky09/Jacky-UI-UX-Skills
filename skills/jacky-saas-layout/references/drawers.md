# Drawer / Sheet

## D1. Choice and layout

Use a Drawer for brief work with an item or filters while retaining list context. Give a large editor with its own sections and navigation a page when a drawer would impede the task. Use the kit's standard Drawer/Sheet.

```text
Header: title + description | close
Body: fields / details / filters / activity
Footer: cancel | primary action / apply (when there is an operation; layout options are in L6)
```

Desktop default: right side, 480 px for a regular form/detail and up to 640 px for a complex one; filters may start at 400 px. Width is bounded by the viewport. On a narrow screen, the panel uses the available width; leaving a small part of the page visible is allowed only when fields and actions remain usable. This is layout guidance, not a visual-theme override.

## D2. Scroll and actions

A side Sheet spans the full visible viewport height on desktop and mobile, including read-only details with short content. Keep its header and any footer visible. Give the body `min-height: 0` and let it own vertical scrolling. A read-only Sheet can omit the footer.

The footer accounts for safe area, the on-screen keyboard, and the last error/field. The primary action matches the task: Save, Apply, Create. Cancel returns to the original context. Read-only details need only close; do not add an extra Done. Repeated submit while work is in progress is blocked consistently with the application; an error remains in the panel.

## D3. Focus, closing, and context

Modal and modeless have different behavior. By default, use the kit's modal overlay: accessible name, initial focus, focus trap, inert background, Escape, and focus return to the initiator. Modeless is allowed for a specified scenario with accessible movement between the panel and content; do not impose a focus trap on it.

Close, Escape, and backdrop follow one dirty-state model: in a data editor with unsaved changes, offer save/discard/continue as product capabilities allow; filter forms follow D4. Do not close after an unsuccessful save. After an operation, return the user to the prior scope, query, row, and scroll position, or explain removal/disappearance of the item.

If the initiating control changes or disappears, restore focus to a meaningful surviving control or the resulting item.

Use one layer where possible. Nested confirmation for a dangerous operation is allowed through the kit's standard dialog with correct focus. Nested drawers need a separate scenario and are not the default.

## D4. Filters

A separate Drawer/Sheet filter form uses the batch model in [T2](tables.md#t2-toolbar-and-active-filters): the draft is separate from the applied query, and changes do not start requests. The footer contains Cancel and Apply; reset clears only the draft. Apply sends the form's conditions together; on error, keep the draft and allow retry. Cancel, close, Escape, and backdrop (when it closes the panel) discard the draft without changing the result set. After close, applied conditions are visible near the results. Quick debounce controls remain a separate action-bar scenario; do not automatically apply their model inside the all-filters form.
