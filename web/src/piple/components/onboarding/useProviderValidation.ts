import { useEffect, useRef, useState } from "react";

import { apiFetch } from "@/lib/api";

type ValidationState = "idle" | "pending" | "ok" | "error";

export function useProviderValidation(apiKey: string, provider: string) {
  const [vs, setVs] = useState<ValidationState>("idle");
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ticker = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    if (ticker.current) clearInterval(ticker.current);
    if (!apiKey) {
      setVs("idle");
      setProgress(0);
      return;
    }

    setVs("pending");
    setProgress(0);
    ticker.current = setInterval(() => {
      setProgress((p) => Math.min(p + 12, 90));
    }, 80);
    timer.current = setTimeout(async () => {
      if (ticker.current) clearInterval(ticker.current);
      try {
        await apiFetch("/api/provider/validate", {
          method: "POST",
          body: JSON.stringify({ provider, api_key: apiKey }),
        });
        setProgress(100);
        setVs("ok");
      } catch {
        setProgress(0);
        setVs("error");
      }
    }, 800);

    return () => {
      if (timer.current) clearTimeout(timer.current);
      if (ticker.current) clearInterval(ticker.current);
    };
  }, [apiKey, provider]);

  return { vs, progress };
}
