import { MessageSquare, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

import { Tabs } from "@/piple/components/ui/tabs";
import type { TabItem } from "@/piple/components/ui/tabs";
import { useUiStore } from "@/piple/stores/uiStore";

const CHAT_TAB: TabItem = {
  id: "chat",
  label: "Chat",
  icon: <MessageSquare className="h-3.5 w-3.5" />,
};

const INSPECTOR_TAB: TabItem = {
  id: "inspector",
  label: "Inspector",
  icon: <SlidersHorizontal className="h-3.5 w-3.5" />,
};

/*
 * Placeholders — replaced in later phases.
 * Phase 5 replaces ChatPlaceholder; Phase 2 replaces InspectorPlaceholder.
 */
function ChatPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 gap-3">
      <MessageSquare className="h-8 w-8 text-[var(--color-border-default)]" />
      <p className="text-sm text-[var(--color-text-muted)] text-center">Chat panel — Phase 5</p>
    </div>
  );
}

function InspectorPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 gap-3">
      <SlidersHorizontal className="h-8 w-8 text-[var(--color-border-default)]" />
      <p className="text-sm text-[var(--color-text-muted)] text-center">Node inspector — Phase 2</p>
    </div>
  );
}

function SinglePanel({ id }: { id: "chat" | "inspector" }) {
  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      {id === "chat" ? <ChatPlaceholder /> : <InspectorPlaceholder />}
    </div>
  );
}

function DualPanel() {
  const [activeTab, setActiveTab] = useState<string>("chat");

  const tabs: TabItem[] = [CHAT_TAB, INSPECTOR_TAB];

  const content = activeTab === "chat" ? <ChatPlaceholder /> : <InspectorPlaceholder />;

  return (
    <Tabs
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      className="flex flex-col flex-1 min-h-0"
      contentClassName="flex-1 overflow-y-auto min-h-0"
    >
      {content}
    </Tabs>
  );
}

export function RightPanel() {
  const rightPanelMode = useUiStore((s) => s.rightPanelMode);

  if (rightPanelMode === "closed") {
    return null;
  }

  return (
    <aside className="right-panel-shell" aria-label="Right panel">
      {rightPanelMode === "chat" && <SinglePanel id="chat" />}
      {rightPanelMode === "inspector" && <SinglePanel id="inspector" />}
      {rightPanelMode === "chat+inspector" && <DualPanel />}

      <style>{PANEL_CSS}</style>
    </aside>
  );
}

const PANEL_CSS = `
  .right-panel-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
    position: sticky;
    top: 0;
    border-left: 1px solid var(--color-border-subtle);
    background: var(--color-bg-card);
    overflow: hidden;
    animation: slideInRight 220ms cubic-bezier(0.4, 0, 0.2, 1) both;
  }
`;
