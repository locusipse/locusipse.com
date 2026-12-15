// A reader opens a figure directly. Only the deck hosts a live talk or a take.
export function delivery(search, host = "figure") {
  const mode = new URLSearchParams(search).get("mode");
  if (mode === "film" || mode === "presentation") return mode;
  return host === "deck" ? "presentation" : "article";
}
