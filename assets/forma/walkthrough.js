import { playback } from "./playback.js";

export function passages(files) {
  if (!Array.isArray(files) || !files.length)
    throw new Error("Missing source files");
  return files.flatMap((file) => {
    const { lines, language, label, path, passages } = file;
    if (
      !["c", "markdown"].includes(language) ||
      !label ||
      !path ||
      !lines.length ||
      !passages.length
    )
      throw new Error("Incomplete walkthrough file");
    let last = 0;
    for (const [n, text] of lines) {
      if (!Number.isSafeInteger(n) || n <= last || typeof text !== "string")
        throw new Error("Invalid source line");
      last = n;
    }
    return passages.map(({ focus, caption }, index) => {
      if (
        !caption ||
        !focus.length ||
        focus.some((n) => !lines.some(([number]) => number === n))
      )
        throw new Error("Unknown focus line or missing caption");
      return { file, focus, caption, index };
    });
  });
}

// Small line-oriented vocabulary for the recorded Markdown and C fragments.
export function tokens(text, language) {
  const pattern =
    language === "c"
      ? /(\/\/.*|\/\*.*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(if|else|return|static|void|const|int|char|struct|sizeof|switch|case|break|for|while)\b|\b([A-Z][A-Z_0-9]*|\d+)\b|\b(\w+)(?=\s*\()/g
      : /(\x60[^\n\x60]*\x60)|(\*\*.+?\*\*)|\b(given|when|then|must)\b/g;
  const kinds =
    language === "c"
      ? ["comment", "value", "keyword", "value", "call"]
      : ["call", "value", "keyword"];
  let pos = 0;
  const result = [];
  for (const match of text.matchAll(pattern)) {
    if (match.index > pos) result.push(["plain", text.slice(pos, match.index)]);
    result.push([
      kinds[match.slice(1).findIndex((x) => x !== undefined)],
      match[0],
    ]);
    pos = match.index + match[0].length;
  }
  if (pos < text.length) result.push(["plain", text.slice(pos)]);
  return result;
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}
export function walkthrough(root, files, startPaused) {
  const steps = passages(files);
  const nav = root.querySelector(".passages");
  const source = root.querySelector(".source-lines");
  let group;
  for (const { file, index, focus } of steps) {
    if (!index) {
      group = node("div", "file-group", "");
      group.append(node("span", "file-name", file.label));
      nav.append(group);
    }
    const button = node("button", "passage", "");
    button.setAttribute(
      "aria-label",
      file.label + " · lines " + focus.join(", "),
    );
    group.append(button);
  }
  playback(root, {
    startPaused,
    delay: 4000,
    buttons: ".passage",
    render(i) {
      const { file, focus, index, caption } = steps[i];
      root.querySelector(".filename").textContent = file.path;
      root.querySelector(".counter").textContent = i + 1 + " / " + steps.length;
      root.querySelector("figcaption span").textContent = caption;
      source.replaceChildren();
      let previous = 0;
      for (const [n, text] of file.lines) {
        if (previous && n > previous + 1) {
          const gap = node("div", "omission", "⋯");
          gap.setAttribute(
            "aria-label",
            "Lines " + (previous + 1) + " to " + (n - 1) + " omitted",
          );
          source.append(gap);
        }
        previous = n;
        const line = node("div", "source-line", "");
        const code = node("code", "", "");
        for (const [kind, value] of tokens(text, file.language))
          code.append(node("span", kind, value));
        line.append(node("span", "number", n), code);
        if (focus.includes(n)) line.classList.add("selected");
        source.append(line);
      }
      source.classList.remove("enter");
      void source.offsetWidth;
      if (!index) source.classList.add("enter");
    },
  });
}
