/** Runs a page change with an animation, or instantly where motion is turned off or unsupported. */
export async function withTransition(change: () => void) {
  const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersStill || !("startViewTransition" in document)) return change();

  const { ready, finished } = document.startViewTransition(change);
  ready.catch(() => undefined);
  await finished;
}
