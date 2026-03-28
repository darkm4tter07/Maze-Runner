import { useCallback, useEffect, useState } from "react";

type TimerStatus = "idle" | "running" | "stopped";

export function useTimer() {
  const [milliseconds, setMilliseconds] = useState(0);
  const [status, setStatus] = useState<TimerStatus>("idle");

  useEffect(() => {
    if (status !== "running") return;

    const interval = setInterval(() => {
      setMilliseconds(ms => ms + 10);
    }, 10);

    return () => clearInterval(interval);
  }, [status]);

  const start = useCallback(() => {
    setStatus("running");
  }, []);

  const stop = useCallback(() => {
    setStatus("stopped");
  }, []);

  const reset = useCallback(() => {
    setMilliseconds(0);
    setStatus("idle");
  }, []);

  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const ms = Math.floor((milliseconds % 1000) / 10);

  const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;

  return { milliseconds, status, formatted, start, stop, reset };
}