"use client";

import { useRef, useState } from "react";
import { ArrowRight, Gear, Play } from "./icons";

const funcs = [
  { id: "double", label: "두 배", code: "def f(n):\n    return n * 2", run: (n: number) => n * 2 },
  { id: "plus10", label: "10 더하기", code: "def f(n):\n    return n + 10", run: (n: number) => n + 10 },
  { id: "square", label: "제곱", code: "def f(n):\n    return n * n", run: (n: number) => n * n },
] as const;

type Phase = "idle" | "in" | "inside" | "out";

export function FunctionMachine() {
  const [fid, setFid] = useState<(typeof funcs)[number]["id"]>("double");
  const [text, setText] = useState("4");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  const fn = funcs.find((f) => f.id === fid)!;
  const n = Number(text);
  const valid = text.trim() !== "" && Number.isFinite(n) && Math.abs(n) <= 9999 && Number.isInteger(n);

  function reset() {
    timers.current.forEach((t) => window.clearTimeout(t));
    setPhase("idle");
    setResult(null);
  }

  function run() {
    if (!valid) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    setResult(null);
    setPhase("idle");
    // 한 프레임 뒤에 출발해야 '왼쪽에서 오른쪽으로' 움직임이 보인다
    timers.current = [
      window.setTimeout(() => setPhase("in"), 30),
      window.setTimeout(() => setPhase("inside"), 800),
      window.setTimeout(() => {
        setResult(fn.run(n));
        setPhase("out");
      }, 1700),
    ];
  }

  // 공이 있는 위치: 입력 칸 → 기계 입구 → 기계 안(작아지며 사라짐)
  const chipStyle: React.CSSProperties =
    phase === "idle"
      ? { left: "5%", opacity: 1, transform: "translate(0,-50%) scale(1)" }
      : phase === "in"
        ? { left: "36%", opacity: 1, transform: "translate(0,-50%) scale(1)" }
        : phase === "inside"
          ? { left: "46%", opacity: 0, transform: "translate(0,-50%) scale(.4)" }
          : { left: "46%", opacity: 0, transform: "translate(0,-50%) scale(.4)" };

  return (
    <div className="panel p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="기계 고르기">
        <span className="mr-1 text-sm font-bold">기계 고르기</span>
        {funcs.map((f) => (
          <button key={f.id} type="button" onClick={() => { setFid(f.id); reset(); }} className={`btn ${fid === f.id ? "!bg-ink !text-paper" : ""}`} aria-pressed={fid === f.id}>
            {f.label}
          </button>
        ))}
      </div>

      {/* 무대: 입력 → 기계 → 출력 */}
      <div className="slip relative h-40 overflow-hidden px-3 sm:h-44">
        <span className="absolute left-3 top-2 font-hand text-[22px] leading-none text-ink-soft">입력 (인자)</span>
        <span className="absolute right-3 top-2 font-hand text-[22px] leading-none text-ink-soft">출력 (return)</span>

        <svg className="absolute inset-x-0 top-1/2 h-8 w-full -translate-y-1/2 text-ink-soft" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
          <line x1="14" y1="5" x2="38" y2="5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          <line x1="62" y1="5" x2="84" y2="5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </svg>

        <div
          className="absolute top-1/2 z-10 grid h-12 min-w-12 place-items-center rounded-lg border-[1.5px] border-ink bg-marker px-2 font-code text-lg font-semibold text-on-marker"
          style={{ ...chipStyle, transition: phase === "idle" ? "none" : "left .7s cubic-bezier(.16,1,.3,1), transform .5s ease-in, opacity .5s ease-in" }}
        >
          {valid ? n : "?"}
        </div>

        <div className="absolute left-1/2 top-1/2 grid h-24 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border-2 border-dashed border-leaf bg-leaf-soft text-center sm:w-48">
          <div className="text-leaf">
            <Gear size={30} className={`mx-auto ${phase === "inside" ? "spin" : ""}`} />
            <div className="mt-0.5 text-sm font-bold">{fn.label} 함수</div>
          </div>
        </div>

        <div className="absolute right-4 top-1/2 grid h-12 min-w-12 -translate-y-1/2 place-items-center rounded-lg border-[1.5px] border-dashed border-ink-soft px-2 font-code text-lg font-semibold">
          {phase === "out" && result !== null ? (
            <span className="settle rounded-md bg-marker px-2 text-on-marker">{result}</span>
          ) : (
            <span className="text-ink-soft">?</span>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="machine-n" className="text-sm font-bold">넣을 숫자</label>
          <input id="machine-n" inputMode="numeric" autoComplete="off" value={text} onChange={(e) => { setText(e.target.value); reset(); }} className="input w-24 text-center font-code" aria-invalid={!valid} aria-describedby={valid ? undefined : "machine-err"} />
          <button type="button" onClick={run} disabled={!valid} className="btn btn-primary">
            <Play size={16} /> 넣어 보기
          </button>
        </div>
        <div className="slip px-4 py-3">
          <pre className="m-0 overflow-x-auto font-code text-[14px] leading-7"><code>{fn.code}</code></pre>
          {valid && (
            <div className="mt-2 inline-flex items-center gap-2 rounded-md bg-marker px-2.5 py-0.5 font-code text-[14px] font-semibold text-on-marker">
              f({n}) <ArrowRight size={16} /> {fn.run(n)}
            </div>
          )}
        </div>
      </div>
      {!valid && <p id="machine-err" role="alert" className="mt-2 text-sm font-medium text-red">−9999 ~ 9999 사이의 정수를 넣어 주세요.</p>}
      <p className="mb-0 mt-4 max-w-[68ch] text-[16px]">
        함수는 <b className="hl">값을 받아서(입력) → 정해진 일을 하고 → 결과를 돌려주는(출력)</b> 기계예요. 같은 기계에 다른 값을 넣으면 다른 결과가 나옵니다.
      </p>
    </div>
  );
}
