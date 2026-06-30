import { createStore } from "zustand/vanilla";
import { demoScenarios } from "./demo-scenarios";
import type { DemoStage, DemoStatus } from "./demo-types";

const stageOrder: DemoStage[] = ["knowledge", "workflow", "agent"];
const idleStatuses = (): Record<DemoStage, DemoStatus> => ({ knowledge: "idle", workflow: "idle", agent: "idle" });
type Persisted = { scenarioId: string; completed: DemoStage[] };
type InitialState = Partial<Persisted>;
type DemoState = Persisted & {
  statuses: Record<DemoStage, DemoStatus>;
  startStage: (stage: DemoStage) => void; completeStage: (stage: DemoStage) => void;
  failStage: (stage: DemoStage) => void; canOpen: (stage: DemoStage) => boolean;
  setScenario: (id: string) => void; reset: () => void;
};

function clean(raw: unknown): Persisted {
  const value = raw && typeof raw === "object" ? raw as Partial<Persisted> : {};
  const scenarioId = demoScenarios.some((item) => item.id === value.scenarioId) ? value.scenarioId! : demoScenarios[0].id;
  const completed: DemoStage[] = [];
  if (Array.isArray(value.completed)) {
    for (const stage of value.completed) {
      const expected = stageOrder[completed.length];
      if (stage !== expected) break;
      completed.push(stage);
    }
  }
  return { scenarioId, completed };
}

function readSession(): Persisted {
  if (typeof sessionStorage === "undefined") return clean({});
  try { return clean(JSON.parse(sessionStorage.getItem("aiflow-demo") ?? "{}")); }
  catch { return clean({}); }
}

export function createDemoStore(initial?: InitialState) {
  const hydrated = clean(initial ?? readSession());
  const persist = (value: Persisted) => typeof sessionStorage !== "undefined" && sessionStorage.setItem("aiflow-demo", JSON.stringify(value));
  persist(hydrated);
  return createStore<DemoState>((set, get) => ({
    ...hydrated, statuses: idleStatuses(),
    startStage: (stage) => get().canOpen(stage) && set((state) => ({ statuses: { ...state.statuses, [stage]: "running" } })),
    completeStage: (stage) => set((state) => {
      if (stageOrder[state.completed.length] !== stage || state.statuses[stage] !== "running") return state;
      const completed = [...state.completed, stage];
      persist({ scenarioId: state.scenarioId, completed });
      return { completed, statuses: { ...state.statuses, [stage]: "succeeded" } };
    }),
    failStage: (stage) => get().canOpen(stage) && set((state) => ({ statuses: { ...state.statuses, [stage]: "failed" } })),
    canOpen: (stage) => stageOrder.indexOf(stage) <= get().completed.length,
    setScenario: (id) => set(() => {
      const next = clean({ scenarioId: id, completed: [] }); persist(next);
      return { ...next, statuses: idleStatuses() };
    }),
    reset: () => set((state) => {
      const next = { scenarioId: state.scenarioId, completed: [] as DemoStage[] }; persist(next);
      return { completed: [], statuses: idleStatuses() };
    })
  }));
}

export type DemoStore = ReturnType<typeof createDemoStore>;
export const demoStore = createDemoStore();
