# Plan - Fix Drawing Offset in StudyNotes Editor

## Context
In the StudyNotes editor, the hand-drawing feature (Drawing Mode) has an offset issue where the drawing path does not align with the mouse cursor. This happens because:
1. The canvas is positioned relative to `#editor-wrapper` (outside the scrollable area `.note-editing-area`), causing alignment issues when the page is scrolled.
2. The canvas CSS dimensions (`width: 100%; height: 100%`) conflict with its internal pixel dimensions (`canvas.width` and `canvas.height` which are set to the page's `offsetWidth` and `offsetHeight`), causing coordinate scaling/stretching.
3. The canvas CSS size is not updated in JS to match `.note-editable`'s width and height, only the internal coordinate size is updated.

The goal is to align the drawing canvas exactly with the `.note-editable` workspace (the white page), ensuring that the cursor matches the drawing coordinate 1:1 and scrolls correctly with the page.

## Proposed Changes

### 1. Update CSS
Modify `C:\Users\Admin\Desktop\Kì 3\FRONTEND\btl\StudyNote\html\note.html` to:
- Add `position: relative;` to `.note-editing-area` to act as the positioning parent for the canvas.
- Update `#drawing-canvas` styling to remove the hardcoded `width: 100%; height: 100%; top: 0; left: 0;` and ensure it only handles display/z-index/cursor.

### 2. Update JavaScript
Modify `C:\Users\Admin\Desktop\Kì 3\FRONTEND\btl\StudyNote\js\note.js`:
- In `resizeCanvas()`, append the canvas to `.note-editing-area` dynamically if it isn't already inside it.
- Update `resizeCanvas()` to explicitly set the CSS size (`canvas.style.width` and `canvas.style.height`) as well as `canvas.style.top` and `canvas.style.left` to match `.note-editable`.

## Critical Files
- `C:\Users\Admin\Desktop\Kì 3\FRONTEND\btl\StudyNote\html\note.html` (Styles for editor, canvas, and layout)
- `C:\Users\Admin\Desktop\Kì 3\FRONTEND\btl\StudyNote\js\note.js` (Drawing canvas lifecycle, resizing, and mouse event handlers)

## Verification Plan
1. Open `StudyNote/html/note.html` in browser.
2. Click "Vẽ tay" to enter drawing mode.
3. Draw some lines and verify the drawing aligns perfectly with the cursor.
4. Scroll the editor page and verify the drawing canvas scrolls with the content and maintains its position relative to the page.
5. Resize the window and verify that the drawing coordinates and canvas bounds adjust correctly.
