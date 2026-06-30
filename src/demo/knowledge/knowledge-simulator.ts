export const parseSteps = ["读取文档", "生成知识切片", "建立检索索引"];

export function prefersReducedMotion() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function wait(delay = 90) {
  return new Promise<void>((resolve) => setTimeout(resolve, prefersReducedMotion() ? 0 : delay));
}
