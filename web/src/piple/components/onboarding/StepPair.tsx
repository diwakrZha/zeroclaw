import { useState } from "react";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/piple/components/ui/button";
import { Input } from "@/piple/components/ui/input";

export function StepPair({ onNext }: { onNext: () => void }) {
  const { pair } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await pair(code.trim());
      onNext();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Pairing failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <Input
        label="Pairing code"
        id="pair-code"
        value={code}
        maxLength={6}
        placeholder="000000"
        className="text-center text-xl tracking-widest font-mono"
        onChange={(e) => {
          setCode(e.target.value);
        }}
        error={error ?? undefined}
        // eslint-disable-next-line jsx-a11y/no-autofocus -- first input in onboarding wizard
        autoFocus
      />
      <Button onClick={submit} disabled={busy || code.trim().length < 6} className="w-full">
        {busy ? "Pairing\u2026" : "Pair device"}
      </Button>
    </div>
  );
}
