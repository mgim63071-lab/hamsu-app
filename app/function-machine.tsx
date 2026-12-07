"use client";

import { useRef, useState } from "react";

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

  function run() {
    if (!valid) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    setResult(null);
    setPhase("in");
    timers.current = [
      window.setTimeout(() => setPhase("inside"), 700),
      window.setTimeout(() => {
        setResult(fn.run(n));
        setPhase("out");
      }, 1500),
    ];
  }

  const ballPos = phase === "idle" ? "left-2" : phase === "in" ? "left-[38%]" : phase === "inside" ? "left-[46%] scale-50 opacity-40" : "left-2 hidden";

  return (
    <div className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold">어떤 기계를 쓸까요?</span>
        {funcs.map((f) => (
          <button key={f.id} type="button" onClick={() => { setFid(f.id); setPhase("idle"); setResult(null); }} className={`btn ${fid === f.id ? "btn-primary" : ""}`} aria-pressed={fid === f.id}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="relative flex h-36 items-center overflow-hidden rounded-xl bg-accent-soft px-3">
        <div className="absolute left-2 top-2 text-xs font-bold text-muted">입력 (인자)</div>
        <div className="absolute right-2 top-2 text-xs font-bold text-muted">출력 (return)</div>
        <div className={`absolute top-1/2 z-10 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-accent font-mono text-lg font-bold text-white transition-all duration-700 ${ballPos}`}>
          {valid ? n : "?"}
        </div>
        <div className="mx-auto grid h-24 w-40 place-items-center rounded-2xl border-4 border-func bg-func-soft text-center sm:w-52">
          <div>
            <div className="text-2xl">⚙️</div>
            <div className="font-mono text-sm font-bold text-func">{fn.label} 함수</div>
          </div>
        </div>
        <div className="absolute right-3 top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border-2 border-dashed border-func bg-card font-mono text-lg font-bold">
          {phase === "out" && result !== null ? <span className="pop text-func">{result}</span> : <span className="text-muted">?</span>}
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex items-center gap-2">
          <label htmlFor="machine-n" className="text-sm font-bold">숫자 넣기</label>
          <input id="machine-n" inputMode="numeric" value={text} onChange={(e) => { setText(e.target.value); setPhase("idle"); setResult(null); }} className="input w-24 text-center font-mono" aria-invalid={!valid} />
          <button type="button" onClick={run} disabled={!valid} className="btn btn-primary">▶ 넣어 보기</button>
        </div>
        <pre className="m-0 rounded-xl bg-code px-3 py-2 font-mono text-[13px] leading-6 text-code-fg">{fn.code}{valid ? `\n\nf(${n})  →  ${fn.run(n)}` : ""}</pre>
      </div>
      {!valid && <p className="mt-2 text-sm text-red-600">−9999 ~ 9999 사이의 정수를 넣어 주세요.</p>}
      <p className="mt-3 text-[15px] leading-relaxed">
        함수는 <b>값을 받아서(입력) → 정해진 일을 하고 → 결과를 돌려주는(출력)</b> 기계예요. 같은 기계에 다른 값을 넣으면 다른 결과가 나옵니다.
      </p>
    </div>
  );
}
