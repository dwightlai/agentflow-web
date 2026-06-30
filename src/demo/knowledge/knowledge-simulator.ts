export function prefersReducedMotion() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function wait(delay = 90) {
  return new Promise<void>((resolve) => setTimeout(resolve, prefersReducedMotion() ? 0 : delay));
}
