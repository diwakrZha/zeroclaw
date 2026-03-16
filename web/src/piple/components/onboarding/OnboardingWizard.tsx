import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { getStatus } from "@/lib/api";
import { Button } from "@/piple/components/ui/button";
import { cn } from "@/piple/lib/cn";

import { StepPair } from "./StepPair";
import { StepProvider } from "./StepProvider";

interface StepMeta {
  id: string;
  title: string;
  description: string;
}

const STEPS: StepMeta[] = [
  {
    id: "pair",
    title: "Welcome to Piple",
    description: "Enter the 6-digit pairing code shown in your terminal.",
  },
  {
    id: "provider",
    title: "Connect a provider",
    description: "Add an LLM API key so Piple can run your flows.",
  },
  {
    id: "channels",
    title: "Add a channel",
    description: "Receive and send messages via Slack, Telegram, or Discord.",
  },
  {
    id: "flow",
    title: "Create your first flow",
    description: "You are ready. Build your first no-code automation.",
  },
];

function useWizardSteps(isAuthenticated: boolean) {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setResolved(true);
      return;
    }
    void getStatus()
      .then(() => {
        setStepIndex(1);
        setResolved(true);
      })
      .catch(() => {
        setResolved(true);
      });
  }, [isAuthenticated]);

  return {
    stepIndex,
    resolved,
    next: () => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    },
    back: () => {
      setStepIndex((i) => i - 1);
    },
    finish: () => {
      void navigate("/flows");
    },
  };
}

function StepDots({ steps, current }: { steps: StepMeta[]; current: number }) {
  return (
    <ol className="flex items-center gap-0 mb-10 list-none p-0 m-0">
      {steps.map((s, i) => (
        <li key={s.id} className="flex items-center">
          <div
            className={cn(
              "h-2 w-2 rounded-full transition-all duration-300",
              i < current && "bg-[var(--color-accent)]",
              i === current &&
                "h-3 w-3 bg-[var(--color-accent)] shadow-[0_0_0_3px_var(--color-accent-glow)]",
              i > current && "bg-[var(--color-border-default)]",
            )}
            aria-label={`Step ${i + 1}${i === current ? " (current)" : ""}`}
          />
          {i < steps.length - 1 && (
            <div
              className={cn(
                "h-px w-8 mx-1 transition-colors duration-300",
                i < current ? "bg-[var(--color-accent)]" : "bg-[var(--color-border-default)]",
              )}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function StepContent({
  index,
  onNext,
  onFinish,
}: { index: number; onNext: () => void; onFinish: () => void }) {
  switch (index) {
    case 0:
      return <StepPair onNext={onNext} />;
    case 1:
      return <StepProvider onNext={onNext} />;
    case 2:
      return (
        <div className="flex flex-col gap-5">
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            Connect Slack, Telegram, or Discord to trigger flows from chat. Configure channels later
            in Settings.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onNext} className="flex-1">
              Skip for now
            </Button>
            <Button onClick={onNext} className="flex-1">
              Set up a channel
            </Button>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="flex flex-col gap-5">
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
            All set. Open the canvas, drop nodes, and connect them to build your first automated
            flow.
          </p>
          <Button onClick={onFinish} size="lg" className="w-full">
            Create my first flow
          </Button>
        </div>
      );
    default:
      return null;
  }
}

export function OnboardingWizard() {
  const { isAuthenticated } = useAuth();
  const { stepIndex, resolved, next, back, finish } = useWizardSteps(isAuthenticated);
  const meta = STEPS[stepIndex];
  const vis = isAuthenticated ? STEPS.slice(1) : STEPS;
  const offset = isAuthenticated ? 1 : 0;

  if (!resolved || !meta) return null;

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <StepDots steps={vis} current={stepIndex - offset} />
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-2">
            {meta.title}
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">{meta.description}</p>
        </div>
        <StepContent index={stepIndex} onNext={next} onFinish={finish} />
        {stepIndex > offset && stepIndex < 3 && (
          <button
            type="button"
            onClick={back}
            className="mt-6 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
          >
            &larr; Back
          </button>
        )}
      </div>
    </div>
  );
}
