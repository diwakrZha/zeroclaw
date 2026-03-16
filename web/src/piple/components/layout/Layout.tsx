import { Outlet } from "react-router-dom";

import { useUiStore } from "@/piple/stores/uiStore";

import { Header } from "./Header";
import { RightPanel } from "./RightPanel";
import { Sidebar } from "./Sidebar";

/*
 * CSS Grid 3-column push layout.
 *
 * Columns: [sidebar] [main] [right-panel]
 *
 * --sidebar-w  : 200px, narrows to 48px below 1100px via CSS container query.
 * --panel-w    : 0px when closed, 380px when open.
 *
 * The right panel PUSHES the canvas — it never overlays. React Flow (Phase 3)
 * will call fitView whenever panel width changes via a ResizeObserver.
 */

const PANEL_WIDTH = 380;

export function Layout() {
  const rightPanelMode = useUiStore((s) => s.rightPanelMode);
  const panelOpen = rightPanelMode !== "closed";

  return (
    <div
      className="layout-root"
      style={
        {
          "--sidebar-w": "200px",
          "--panel-w": panelOpen ? `${PANEL_WIDTH}px` : "0px",
        } as React.CSSProperties
      }
    >
      <Sidebar />

      <div className="layout-main">
        <Header />
        <main className="layout-content">
          <Outlet />
        </main>
      </div>

      <RightPanel />

      <style>{LAYOUT_CSS}</style>
    </div>
  );
}

/*
 * Scoped CSS — keeps grid logic out of Tailwind utility noise.
 * The sidebar collapses to icon-only at viewports below 1100px.
 */
const LAYOUT_CSS = `
  .layout-root {
    display: grid;
    grid-template-columns: var(--sidebar-w) 1fr var(--panel-w);
    grid-template-rows: 1fr;
    min-height: 100vh;
    background: var(--color-bg-primary);
    transition: grid-template-columns 220ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .layout-main {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-width: 0;
    overflow: hidden;
  }

  .layout-content {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }

  /* Sidebar shell */
  .sidebar-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
    position: sticky;
    top: 0;
    border-right: 1px solid var(--color-border-subtle);
    background: var(--color-bg-card);
    overflow: hidden;
    transition: width 220ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Sidebar labels — hidden when collapsed */
  .sidebar-label {
    display: inline;
    white-space: nowrap;
    overflow: hidden;
    transition: opacity 150ms ease, width 150ms ease;
  }

  @media (max-width: 1099px) {
    .layout-root {
      --sidebar-w: 48px;
    }
    .sidebar-label {
      display: none;
    }
  }
`;
