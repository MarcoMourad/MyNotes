# MyNotes 📝

**MyNotes** is a personal, fully offline handwritten-notes desktop app for Windows — built as my own alternative to Goodnotes, with **unlimited notebooks and pages** and no paywall.

> برنامج نوتس شخصي لويندوز، بيشتغل أوفلاين بالكامل، كشاكيل وصفحات من غير أي حد.

## Features

- 📚 **Unlimited notebooks & pages** — folders, tags, and global search (titles, typed text, and PDF text) that jumps to the exact page
- ✒️ **6 pen types** — Fountain, Ball, Brush, Pencil, Marker, Calligraphy — with solid/dashed/dotted line styles and live preview
- 🎛️ **Pen settings** — Tip Sharpness, Pressure Sensitivity, Stroke Stabilization, Draw and Hold, and Writing Delay (0–200 ms)
- 🖱️ **Mouse-first** — left click + hold to draw, **right click + hold to erase**, stroke smoothing for clean mouse handwriting
- 🎡 **Floating tool wheel** — draggable radial menu, click the center to collapse it to a small circle, fully customizable from settings
- 📄 **PDF import & annotate** — lecture slides become a notebook you can write and highlight on, insert blank pages, export back to PDF (works offline, pdf.js bundled)
- 🔦 **Smooth laser pointer** — silky glowing trail with smoothness/thickness/fade/color settings
- 📏 **Professional ruler** — frosted acrylic, cm/mm on both edges, angle & length badge, angle snapping, resizable, cm/inch
- 🔷 **13 geometric shapes** including X/Y axes, optional fill
- 🎴 **Flashcards** with spaced repetition and study stats
- ♾️ **Infinite whiteboard** with minimap and export
- 🎙️ **Audio notes** — record while writing, tap a marker to hear that moment
- 📋 **Templates** — study planner, to-do, summary, exam sheet, Cornell notes, weekly schedule
- 💾 **Auto-backup** to a folder you choose, plus manual backup export/import
- 🖼️ **Paste screenshots with Ctrl+V** while drawing, plus drag-and-drop images/PDFs
- 🧑‍🏫 **Black Board** — realistic chalkboard page/board style with chalk writing
- 🖱️ **Selection right-click menu** — Save as Screenshot, Copy, Delete, Move to another page, print selected region (Ctrl+C/X/V/D too)
- 🖼️ **Real library thumbnails** — each notebook shows its actual first page, with pinning, Recent section, and sorting
- 🖥️ **Presentation mode** — fullscreen, UI hidden, laser pointer ready
- ✨ **Smart Draw** — automatically beautifies mouse handwriting live: removes jitter and broken curves, rounds harsh corners, keeps your handwriting's character (strength slider)
- ↩️ **Ctrl+Z / Ctrl+Shift+Z / Ctrl+Y** — 80-step undo/redo that works even with an Arabic keyboard layout
- ✍️ **Black Board signature** — chalk "Eng. Marco Mourad" signature on the frameless smudged blackboard
- 📐 **Native PDF size** — imported PDFs open at their original page size/aspect/resolution (16:9 slides stay wide), rendered crisp at ~2400px, exported at the original size
- 🖍️ **Real fluorescent highlighter** — 8 fluorescent shades, opacity slider (5–92%), text stays readable underneath
- 🖊️ **10 distinct pens** — fountain, ball, brush, pencil, marker, calligraphy + new gel, fineliner, charcoal, watercolor, each with its real stroke feel, opacity and ink-flow controls
- 📖 **Page view modes + Book flip** — single/two-page/continuous/gaps/fit/actual-size/read/full-screen side menu, and a realistic drag-to-flip Book mode
- ⚡ **Faster startup** — PDF engine loads only on first PDF import
- 🎨 **11 themes** — Chalk Nib, iOS (full iOS design language), Dracula, Nord, Tokyo Night, Catppuccin, Gruvbox, One Dark, Monokai, Solarized, Rosé Pine
- 📚 **Library Shelf home** — folder cards + Recent in YouTube-playlist rows, folder view with type filter/search/sort, List/Playlist/Grid display modes
- 📌 **Customizable bars** — pin/unpin/reorder top pen-bar tools; centered favorites pen bar with editable presets
- ✒️ **Chalk Nib identity** — new logo/icon, "your own notes in one place"
- 🔤 **Text selection** — select PDF/typed text, right-click for highlight/underline/color/copy; text-based highlighter snaps to lines with layering, toggle Text based / Free pen
- 🎨 **Spray brush** — realistic airbrush that builds up as you hold
- 🗂️ **Tabs & shortcuts** — Ctrl+Tab switching, drag tab out into its own window, Ctrl+F find, Ctrl+K command palette, full keyboard shortcuts
- 🦀 **Tauri (Rust) desktop app** — small native Windows installer built by GitHub Actions (`.github/workflows/build-windows.yml`)
- 🌙 Calm dark interface with notebook tabs, grouped toolbar, and favorite pens bar
- 🌐 **Arabic / English** UI toggle (RTL/LTR)
- 🔒 **Private by design** — everything is stored locally on your device, no account, no cloud, no tracking

## Run it

### As a desktop app (Electron)

```bash
npm install
npm start
```

### In a browser

Just open `index.html` — the whole app is a single self-contained file and works offline.

## Tech

- Vanilla HTML/CSS/JavaScript (single-file app, no build step)
- Canvas 2D with Pointer Events for drawing
- IndexedDB + localStorage for local persistence
- [pdf.js](https://mozilla.github.io/pdf.js/) bundled inline for offline PDF import
- [Electron](https://www.electronjs.org/) shell for the Windows desktop app

## Author

**Marco Mourad Mosaad** — built for personal study use.
