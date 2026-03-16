import { create } from "zustand";

export interface ChatContextPill {
  type: "flow" | "run";
  id: string;
}

export type RightPanelMode = "closed" | "chat" | "inspector" | "chat+inspector";

interface UiState {
  rightPanelMode: RightPanelMode;
  rightPanelWidth: number;
  selectedNodeId: string | null;
  chatContextPills: ChatContextPill[];
  activeModal: string | null;
  locale: string;
  maxConcurrentWs: number;
}

interface UiActions {
  toggleRightPanel: (mode?: RightPanelMode) => void;
  selectNode: (id: string | null) => void;
  addChatContext: (pill: ChatContextPill) => void;
  removeChatContext: (id: string) => void;
  openModal: (id: string) => void;
  closeModal: () => void;
  setMaxConcurrency: (n: number) => void;
}

const INITIAL_STATE: UiState = {
  rightPanelMode: "closed",
  rightPanelWidth: 400,
  selectedNodeId: null,
  chatContextPills: [],
  activeModal: null,
  locale: "en",
  maxConcurrentWs: 4,
};

let lastActiveMode: Exclude<RightPanelMode, "closed"> = "chat";

function panelAfterSelect(id: string | null, current: RightPanelMode): RightPanelMode {
  if (id !== null) {
    if (current === "closed") {
      lastActiveMode = "inspector";
      return "inspector";
    }
    if (current === "chat") return "chat+inspector";
    return current;
  }
  if (current === "inspector") return "closed";
  if (current === "chat+inspector") return "chat";
  return current;
}

export const useUiStore = create<UiState & UiActions>((set, get) => ({
  ...INITIAL_STATE,

  toggleRightPanel(mode?: RightPanelMode) {
    if (mode !== undefined) {
      if (mode !== "closed") lastActiveMode = mode;
      set({ rightPanelMode: mode });
      return;
    }
    const current = get().rightPanelMode;
    if (current === "closed") {
      set({ rightPanelMode: lastActiveMode });
    } else {
      lastActiveMode = current;
      set({ rightPanelMode: "closed" });
    }
  },

  selectNode(id: string | null) {
    const next = panelAfterSelect(id, get().rightPanelMode);
    set({ selectedNodeId: id, rightPanelMode: next });
  },

  addChatContext(pill: ChatContextPill) {
    set((s) => ({
      chatContextPills: s.chatContextPills.some((p) => p.id === pill.id)
        ? s.chatContextPills
        : [...s.chatContextPills, pill],
    }));
  },

  removeChatContext(id: string) {
    set((s) => ({
      chatContextPills: s.chatContextPills.filter((p) => p.id !== id),
    }));
  },

  openModal(id: string) {
    set({ activeModal: id });
  },
  closeModal() {
    set({ activeModal: null });
  },
  setMaxConcurrency(n: number) {
    set({ maxConcurrentWs: Math.max(1, Math.min(n, 16)) });
  },
}));
