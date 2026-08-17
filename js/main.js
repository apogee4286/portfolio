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

const diagrams = document.querySelectorAll("pre.mermaid");
if (diagrams.length > 0) {
  await mermaid.run({
    querySelector: "pre.mermaid",
  });
}
