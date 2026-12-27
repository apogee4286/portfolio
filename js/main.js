import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  securityLevel: "loose",
  flowchart: {
    curve: "linear",
    htmlLabels: true,
  },
});

let userScrolled = false;
for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) {
  addEventListener(type, () => { userScrolled = true; }, { passive: true });
}
addEventListener("hashchange", () => { userScrolled = false; });

const diagrams = document.querySelectorAll("pre.mermaid");
if (diagrams.length > 0) {
  await mermaid.run({
    querySelector: "pre.mermaid",
  });

  // Rendering changes the page height, so realign with the linked section.
  if (location.hash && !userScrolled) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}
