"use client";

import { useState } from "react";
import type { Env, Lesson, Val } from "./stepper-types";

function ValueView({ v }: { v: Val }) {
  if (typeof v === "string") return <span className="font-mono text-[15px]">{v}</span>;
  if ("list" in v) {
    return (
      <span className="inline-flex flex-wrap gap-1 align-middle">
        {v.list.map((x, i) => (
          <span key={i} className={`flex flex-col items-center rounded border px-2 py-0.5 text-center font-mono text-[14px] ${v.hi === i ? "border-accent bg-accent-soft font-bold" : "border-line bg-card"}`}>
            <span className="text-[10px] leading-none text-muted">{i}</span>
            {x}
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col gap-0.5 align-middle">
      {v.dict.map(([k, val]) => (
        <span key={k} className={`flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[14px] ${v.hi === k ? "border-accent bg-accent-soft font-bold" : "border-line bg-card"}`}>
          <span>{k}</span>
          <span className="text-muted">→</span>
          <span>{val}</span>
        </span>
      ))}
    </span>
  );
}

function EnvView({ env, flash, ret }: { env: Env; flash: string[]; ret?: string }) {
  const names = Object.keys(env.vars);
  const isFunc = env.kind === "func";
  return (
    <div className={`rounded-xl border-2 p-3 ${isFunc ? "border-func bg-func-soft" : "border-line bg-card"}`}>
      <div className={`mb-2 text-xs font-bold ${isFunc ? "text-func" : "text-muted"}`}>
        {isFunc ? "📦 " : "🌐 "}
        {env.title}
      </div>
      {names.length === 0 ? (
        <div className="text-sm text-muted">(변수 없음)</div>
      ) : (
        <ul className="flex flex-col gap-2">
          {names.map((n) => (
            <li key={n} className={`flex items-center gap-2 rounded-lg px-2 py-1 ${flash.includes(n) ? "pop bg-accent-soft ring-2 ring-accent" : ""}`}>
              <span className="w-14 shrink-0 font-mono text-sm font-bold">{n}</span>
              <span className="text-muted">=</span>
              <ValueView v={env.vars[n]} />
            </li>
          ))}
        </ul>
      )}
      {ret !== undefined && (
        <div className="pop mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-bold text-white">
          ↩ return {ret} <span className="font-normal opacity-90">— 이 값이 부른 곳으로 돌아가요</span>
        </div>
      )}
    </div>
  );
}

export function Stepper({ title, lesson }: { title: string; lesson: Lesson }) {
  const [i, setI] = useState(0);
  const { code, steps } = lesson;
  const s = steps[i];
  const lines = code.split("\n");

  return (
    <div className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-bold">{title}</h3>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
          {i + 1} / {steps.length} 단계
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <pre className="m-0 overflow-x-auto rounded-xl bg-code p-3 text-[14px] leading-7 text-code-fg" aria-label="파이썬 코드">
          {lines.map((ln, idx) => {
            const on = s.line === idx + 1;
            return (
              <div key={idx} className={`-mx-3 flex px-3 ${on ? "bg-code-hi" : ""}`}>
                <span className={`mr-3 w-5 shrink-0 select-none text-right ${on ? "text-gold" : "text-code-dim"}`}>{idx + 1}</span>
                <span className="whitespace-pre font-mono">{ln || " "}</span>
                {on && <span className="ml-auto pl-3 text-gold">◀</span>}
              </div>
            );
          })}
        </pre>

        <div className="flex flex-col gap-3">
          {s.env.map((e, k) => (
            <EnvView key={k} env={e} flash={s.flash ?? []} ret={e.kind === "func" ? s.ret : undefined} />
          ))}
          <div className="rounded-xl bg-black px-3 py-2 font-mono text-sm text-green-300">
            <div className="mb-1 text-[11px] text-gray-400">화면 출력</div>
            {s.out && s.out.length > 0 ? s.out.map((o, k) => <div key={k}>{o}</div>) : <div className="text-gray-500">(아직 없음)</div>}
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-xl border-l-4 border-accent bg-accent-soft px-4 py-3 text-[15px] leading-relaxed" aria-live="polite">
        {s.note}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className="btn">
          ◀ 이전
        </button>
        <button type="button" onClick={() => setI((v) => Math.min(steps.length - 1, v + 1))} disabled={i === steps.length - 1} className="btn btn-primary">
          다음 ▶
        </button>
        <button type="button" onClick={() => setI(0)} className="btn">
          ↺ 처음부터
        </button>
      </div>
    </div>
  );
}
