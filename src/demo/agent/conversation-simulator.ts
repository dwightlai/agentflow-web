import { prefersReducedMotion } from "../knowledge/knowledge-simulator";

export function streamChunks(chunks: string[], onChunk: (text: string) => void, onDone: () => void) {
  let index = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tick = () => {
    onChunk(chunks[index++]);
    if (index === chunks.length) onDone();
    else timer = setTimeout(tick, prefersReducedMotion() ? 0 : 90);
  };
  timer = setTimeout(tick, prefersReducedMotion() ? 0 : 20);
  return () => timer && clearTimeout(timer);
}
