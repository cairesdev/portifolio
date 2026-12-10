"use client";

import { useEffect, useSyncExternalStore } from "react";

const KEY = "motion";
const EVENT = "motion-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

const isPaused = () => localStorage.getItem(KEY) === "off";

export function MotionToggle({ pause, resume }: { pause: string; resume: string }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "off" : "on";
  }, [paused]);

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => {
        localStorage.setItem(KEY, paused ? "on" : "off");
        window.dispatchEvent(new Event(EVENT));
      }}
      className="cursor-pointer rounded-full border border-surface px-3.5 py-2 font-mono text-xs leading-normal text-mist transition-colors hover:text-paper"
    >
      {paused ? resume : pause}
    </button>
  );
}
