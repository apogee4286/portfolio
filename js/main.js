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

// Diagrams change the page height as they render. Keep a linked section in place
// until the page settles or the visitor scrolls.
let userScrolled = false;
for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) {
  addEventListener(type, () => { userScrolled = true; }, { passive: true });
}
addEventListener("hashchange", () => { userScrolled = false; });

const root = document.documentElement;
const realign = () => {
  if (location.hash && !userScrolled) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
};
const observer = new ResizeObserver(realign);
root.style.overflowAnchor = "none";
observer.observe(document.body);

const diagrams = document.querySelectorAll("pre.mermaid");
if (diagrams.length > 0) {
  await mermaid.run({
    querySelector: "pre.mermaid",
  });
}

setTimeout(() => {
  observer.disconnect();
  root.style.overflowAnchor = "";
}, 1500);
