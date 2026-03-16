import { useNavigate } from "react-router-dom";

import { Button } from "@/piple/components/ui/button";

export default function FlowListPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">Flows</h1>
        <Button
          onClick={() => {
            void navigate("/flows/new");
          }}
        >
          New Flow
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => {
            void navigate("/flows/new");
          }}
          className="card flex flex-col items-center justify-center h-40 border-dashed text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
        >
          <span className="text-3xl mb-2">+</span>
          <span className="text-sm">Create your first flow</span>
        </button>
      </div>
    </div>
  );
}
