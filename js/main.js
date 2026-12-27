// Fonts and media can shift the page as it loads. Keep a linked section in place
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

setTimeout(() => {
  observer.disconnect();
  root.style.overflowAnchor = "";
}, 1500);
