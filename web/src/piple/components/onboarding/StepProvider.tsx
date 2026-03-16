import { useState } from "react";

import { putConfig } from "@/lib/api";
import { Button } from "@/piple/components/ui/button";
import { Input } from "@/piple/components/ui/input";
import { Select } from "@/piple/components/ui/select";

import { useProviderValidation } from "./useProviderValidation";

const PROVIDERS = [
  { value: "anthropic", label: "Anthropic" },
  { value: "openai", label: "OpenAI" },
  { value: "google", label: "Google Gemini" },
  { value: "mistral", label: "Mistral" },
  { value: "groq", label: "Groq" },
];

export function StepProvider({ onNext }: { onNext: () => void }) {
  const [provider, setProvider] = useState("anthropic");
  const [apiKey, setApiKey] = useState("");
  const { vs, progress } = useProviderValidation(apiKey, provider);

  const save = async () => {
    await putConfig(`[provider]\nname = "${provider}"\napi_key = "${apiKey}"\n`);
    onNext();
  };

  return (
    <div className="flex flex-col gap-5">
      <Select
        label="Provider"
        options={PROVIDERS}
        value={provider}
        onChange={(e) => {
          setProvider(e.target.value);
          setApiKey("");
        }}
      />
      <div className="flex flex-col gap-1.5">
        <Input
          label="API key"
          id="api-key"
          type="password"
          value={apiKey}
          placeholder="sk-\u2026"
          onChange={(e) => {
            setApiKey(e.target.value);
          }}
          error={vs === "error" ? "Key invalid or unreachable" : undefined}
          hint={vs === "ok" ? "Key verified" : undefined}
        />
        {vs === "pending" && (
          <div className="h-1 w-full rounded-full bg-[var(--color-border-default)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
      <Button onClick={save} disabled={vs !== "ok"} className="w-full">
        Save and continue
      </Button>
    </div>
  );
}
