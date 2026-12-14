import { playback } from "./playback.js";
import { reserve } from "./layout.js";
import { animate } from "./motion.js";

// Treat punctuation in code samples literally. Prefer longer matches at a tie.
export function segments({ body, terms = [], lines = [] }) {
  const rows = body.split("\n");
  if (lines.some((n) => !Number.isInteger(n) || n < 1 || n > rows.length))
    throw new RangeError("Highlighted lines must be within the excerpt");
  if (terms.some((term) => typeof term !== "string" || !term.length))
    throw new TypeError("Highlight terms must be non-empty strings");
  const words = [...terms].sort((a, b) => b.length - a.length);
  const parts = [];
  rows.forEach((row, i) => {
    if (i) parts.push({ text: "\n", highlighted: false });
    if (lines.includes(i + 1)) {
      parts.push({ text: row, highlighted: true });
      return;
    }
    let start = 0;
    while (start < row.length) {
      let next = row.length,
        match;
      for (const word of words) {
        const pos = row.indexOf(word, start);
        if (pos >= 0 && pos < next) {
          next = pos;
          match = word;
        }
      }
      if (next > start)
        parts.push({ text: row.slice(start, next), highlighted: false });
      if (!match) break;
      parts.push({ text: match, highlighted: true });
      start = next + match.length;
    }
  });
  return parts;
}

function fill(sheet, entry) {
  sheet.querySelector("code").textContent = entry.path;
  const box = sheet.querySelector(".excerpt");
  box.classList.toggle("code", entry.code === true);
  box.replaceChildren();
  for (const { text, highlighted } of segments(entry)) {
    if (!highlighted) box.append(text);
    else {
      const emphasis = document.createElement("b");
      emphasis.textContent = text;
      box.append(emphasis);
    }
  }
  return box;
}

export function comparison(
  root,
  entries,
  { delay = 6500, startPaused = false, onSelect, onFrame } = {},
) {
  if (!entries.length)
    throw new RangeError("A comparison needs at least one excerpt");
  root.classList.add("comparison");
  const tabs = root.querySelector(".tabs");
  const sheet = root.querySelector(".sheet");
  const caption = root.querySelector("figcaption span");
  tabs.replaceChildren(
    ...entries.map((entry) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = entry.label;
      if (entry.detail) {
        const detail = document.createElement("span");
        detail.textContent = entry.detail;
        button.append(detail);
      }
      return button;
    }),
  );
  reserve(
    sheet,
    entries.map((entry) => (probe) => fill(probe, entry)),
  );
  reserve(
    caption.parentElement,
    entries.map((entry) => (probe) => {
      probe.querySelector("span").textContent = entry.caption;
    }),
  );
  playback(root, {
    buttons: ".tabs button",
    delay,
    startPaused,
    onFrame,
    render(index) {
      const entry = entries[index];
      caption.textContent = entry.caption;
      animate(fill(sheet, entry));
      onSelect?.(index);
    },
  });
}
