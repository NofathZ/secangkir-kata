"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogoMark } from "./LogoMark";

type Phase = "idle" | "covering" | "waiting" | "revealing";

const COVER_MS = 520;
const REVEAL_MS = 620;
const MAX_WAIT_MS = 8000;

const wave =
  "M0 40C120 80 240 80 360 50S600 0 720 30 960 80 1080 50 1320 10 1440 40";

function Wave({ flipped }: { flipped?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`absolute left-0 h-[70px] w-full ${
        flipped ? "bottom-full -scale-y-100" : "top-full"
      }`}
    >
      <path d={`${wave}V0H0Z`} fill="#f4f1e2" />
      <path
        d={wave}
        fill="none"
        stroke="#1f3629"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Wisp({ className, delay }: { className: string; delay: string }) {
  return (
    <svg
      viewBox="0 -10 24 70"
      className={`absolute h-16 w-6 animate-[steam-rise_1.7s_ease-in-out_infinite] ${className}`}
      style={{ animationDelay: delay }}
    >
      <path
        d="M12 58C2 46 22 38 12 26S22 8 12 -4"
        fill="none"
        stroke="#8dbb8f"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [isPending, startTransition] = useTransition();
  const phaseRef = useRef<Phase>("idle");
  const timers = useRef<number[]>([]);

  const update = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const pending = timers.current;
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");
      if (!anchor || !anchor.getAttribute("href")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      event.stopPropagation();
      if (phaseRef.current !== "idle") return;

      const destination = `${url.pathname}${url.search}${url.hash}`;
      update("covering");
      later(() => {
        update("waiting");
        startTransition(() => router.push(destination));
        later(() => {
          if (phaseRef.current === "waiting") update("revealing");
        }, MAX_WAIT_MS);
      }, COVER_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [router]);

  useEffect(() => {
    if (phaseRef.current === "waiting" && !isPending) {
      update("revealing");
    }
  }, [isPending, pathname]);

  useEffect(() => {
    if (phase !== "revealing") return;
    const id = window.setTimeout(() => update("idle"), REVEAL_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  return (
    <div aria-hidden="true" data-phase={phase} className="steam-veil">
      <div className="relative h-full w-full bg-ground">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-[12%] size-80 animate-[steam-drift_5s_ease-in-out_infinite] rounded-full bg-blush/70 blur-3xl" />
          <div className="absolute -right-24 top-[45%] size-96 animate-[steam-drift_6s_ease-in-out_infinite] rounded-full bg-band blur-3xl" />
          <div className="absolute left-[38%] top-[70%] size-72 animate-[steam-drift_7s_ease-in-out_infinite] rounded-full bg-butter/60 blur-3xl" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative size-28">
            <Wisp className="left-[22%] top-[-40px]" delay="0s" />
            <Wisp className="left-[44%] top-[-52px]" delay="0.5s" />
            <Wisp className="left-[66%] top-[-40px]" delay="1s" />
            <LogoMark className="relative size-28" />
          </div>
        </div>
        <Wave />
        <Wave flipped />
      </div>
    </div>
  );
}
