// Resolves once the entry loader's logo reveal has finished (or timed out).
// Heavy work that would drop frames mid-reveal — the hero's three.js shader —
// waits on this, so it compiles behind the loader's static closing frame.
let settle;

export const loaderSettled = new Promise((resolve) => {
  settle = resolve;
});

export function markLoaderSettled() {
  settle();
}
