"use client";

import { Pause, Play, RotateCcw, RotateCw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { T } from "@/components/T";

const RATES = [1, 1.25, 1.5, 2, 0.75];
const TICK_SECONDS = 0.25;
const SKIP_SECONDS = 10;

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Simulated narration: the clock, seeking and speed are real, there is just no sound behind them. */
export function NarrationPlayer({ author, duration }: { author: string; duration: number }) {
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [pinned, setPinned] = useState(false);
  const running = playing && time < duration;

  const seek = (to: number) => setTime(Math.min(duration, Math.max(0, to)));

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setTime((now) => Math.min(duration, now + TICK_SECONDS * rate)),
      TICK_SECONDS * 1000,
    );
    return () => clearInterval(timer);
  }, [running, rate, duration]);

  function togglePlay() {
    if (time >= duration) setTime(0);
    setPlaying(!running);
    if (!running) setPinned(true);
  }

  return (
    <section
      aria-labelledby="narration-title"
      className={`player glass rounded-xl p-4 ${pinned ? "sticky top-26 z-20 shadow-xl shadow-black/15 md:top-20" : ""}`}
    >
      <div className="flex items-start gap-3">
        <h2 id="narration-title" className="flex-1 text-sm font-semibold">
          <T es={`Deja que ${author} te narre la nota`} en={`Let ${author} read you the story`} />
          <span className={`ml-2 font-normal text-mist ${pinned ? "max-sm:hidden" : ""}`}>
            <T es="(demo sin sonido)" en="(silent demo)" />
          </span>
        </h2>
        {pinned && (
          <button
            type="button"
            className="-m-1.5 rounded p-1.5 hover:bg-bone/10"
            onClick={() => {
              setPlaying(false);
              setPinned(false);
            }}
          >
            <X aria-hidden className="size-5" />
            <span className="sr-only">
              <T es="Cerrar reproductor" en="Close player" />
            </span>
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <button
          type="button"
          onClick={togglePlay}
          className="grid size-10 place-items-center rounded-md bg-crimson text-white hover:bg-[#be123c]"
        >
          {running ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
          <span className="sr-only">
            {running ? <T es="Pausar" en="Pause" /> : <T es="Reproducir" en="Play" />}
          </span>
        </button>
        <span className="text-sm tabular-nums">
          {formatTime(time)} / {formatTime(duration)}
        </span>
        <label className="flex min-w-32 flex-1 max-sm:order-last max-sm:basis-full">
          <span className="sr-only">
            <T es="Posición de la narración" en="Narration position" />
          </span>
          <input
            type="range"
            min={0}
            max={duration}
            value={Math.floor(time)}
            aria-valuetext={formatTime(time)}
            onChange={(event) => seek(Number(event.target.value))}
            className="w-full accent-crimson"
          />
        </label>
        <div className="flex gap-1 max-sm:ml-auto">
          <button type="button" onClick={() => seek(time - SKIP_SECONDS)} className="player-key">
            <RotateCcw aria-hidden className="size-4" />
            <span aria-hidden>10</span>
            <span className="sr-only">
              <T es="Atrasar 10 segundos" en="Back 10 seconds" />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRate(RATES[(RATES.indexOf(rate) + 1) % RATES.length]!)}
            className="player-key w-14"
          >
            <span className="sr-only">
              <T es="Velocidad" en="Speed" />
            </span>
            {rate}x
          </button>
          <button type="button" onClick={() => seek(time + SKIP_SECONDS)} className="player-key">
            <span aria-hidden>10</span>
            <RotateCw aria-hidden className="size-4" />
            <span className="sr-only">
              <T es="Adelantar 10 segundos" en="Forward 10 seconds" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
