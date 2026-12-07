"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Cube, Page, Replay, Return } from "./icons";
import type { Env, Lesson, Val } from "./stepper-types";

function Slot({ children, on }: { children: React.ReactNode; on?: boolean }) {
  return (
    <span className={`inline-flex min-w-9 items-center justify-center rounded-md border-[1.5px] border-ink px-2 py-0.5 font-code text-[14px] font-medium ${on ? "bg-marker text-on-marker" : "bg-sheet"}`}>
      {children}
    </span>
  );
}

function ValueView({ v }: { v: Val }) {
  if (typeof v === "string") return <Slot>{v}</Slot>;
  if ("list" in v) {
    return (
      <span className="inline-flex flex-wrap items-end gap-1">
        {v.list.map((x, i) => (
          <span key={i} className="flex flex-col items-center">
            <span className="font-code text-[10px] leading-none text-ink-soft">{i}</span>
            <Slot on={v.hi === i}>{x}</Slot>
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col gap-1">
      {v.dict.map(([k, val]) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <Slot on={v.hi === k}>{k}</Slot>
          <ArrowRight size={14} className="text-ink-soft" />
          <Slot>{val}</Slot>
        </span>
      ))}
    </span>
  );
}

function EnvView({ env, flash, ret }: { env: Env; flash: string[]; ret?: string }) {
  const names = Object.keys(env.vars);
  const isFunc = env.kind === "func";
  return (
    <div className={`settle rounded-lg p-3 ${isFunc ? "border-2 border-dashed border-leaf bg-leaf-soft" : "border-[1.5px] border-ink bg-sheet"}`}>
      <div className={`mb-2 flex items-center gap-1.5 text-[13px] font-bold ${isFunc ? "text-leaf" : "text-ink-soft"}`}>
        {isFunc ? <Cube size={16} /> : <Page size={16} />}
        {env.title}
      </div>
      {names.length === 0 ? (
        <div className="text-sm text-ink-soft">(변수 없음)</div>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {names.map((n) => (
            <li key={n} className={`flex items-center gap-2 rounded-md px-2 py-1 ${flash.includes(n) ? "flash" : ""}`}>
              <span className="w-16 shrink-0 font-code text-[14px] font-semibold">{n}</span>
              <span className="text-ink-soft">=</span>
              <ValueView v={env.vars[n]} />
            </li>
          ))}
        </ul>
      )}
      {ret !== undefined && (
        <div className="settle mt-3 inline-flex items-center gap-2 rounded-full bg-pen px-3.5 py-1.5 text-sm font-bold text-on-pen">
          <Return size={16} />
          return <span className="font-code">{ret}</span>
          <span className="font-normal opacity-90">— 부른 곳으로 돌아가요</span>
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
    <figure className="panel m-0 overflow-hidden">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-[1.5px] border-ink px-4 py-3">
        <h3 className="text-[16px] font-bold">{title}</h3>
        <div className="flex items-center gap-3">
          <ol className="m-0 flex list-none items-center gap-1.5 p-0" aria-label="단계 이동">
            {steps.map((_, k) => (
              <li key={k}>
                <button type="button" onClick={() => setI(k)} className={`dot ${k === i ? "dot-now" : k < i ? "dot-done" : ""}`} aria-label={`${k + 1}단계로 이동`} aria-current={k === i ? "step" : undefined} />
              </li>
            ))}
          </ol>
          <span className="font-code text-xs text-ink-soft tabular-nums">
            {i + 1}/{steps.length}
          </span>
        </div>
      </figcaption>

      <div className="grid md:grid-cols-[1fr_1fr]">
        <pre className="slip m-3 overflow-x-auto rounded-lg p-0 py-2 font-code text-[14px] leading-8" aria-label="파이썬 코드">
          {lines.map((ln, idx) => {
            const on = s.line === idx + 1;
            return (
              <div key={idx} className={`flex items-center px-3 ${on ? "bg-marker-wash" : ""}`}>
                <span className="mr-3 w-5 shrink-0 select-none text-right text-xs text-ink-soft tabular-nums">{idx + 1}</span>
                <span className="whitespace-pre">{ln || " "}</span>
                {on && <ArrowLeft size={16} className="ml-auto shrink-0 pl-2 text-ink" />}
              </div>
            );
          })}
        </pre>

        <div className="flex flex-col gap-3 p-3 md:pl-0">
          {s.env.map((e, k) => (
            <EnvView key={`${i}-${k}`} env={e} flash={s.flash ?? []} ret={e.kind === "func" ? s.ret : undefined} />
          ))}
          <div className="rounded-lg bg-ink px-3 py-2.5 font-code text-sm text-paper">
            <div className="mb-1 text-[11px] opacity-70">화면 출력</div>
            {s.out && s.out.length > 0 ? s.out.map((o, k) => <div key={k}>{o}</div>) : <div className="opacity-50">(아직 없음)</div>}
          </div>
        </div>
      </div>

      <div className="border-t-[1.5px] border-ink px-4 py-4">
        <p className="m-0 min-h-[3.4rem] max-w-[68ch] text-[16px] leading-relaxed" aria-live="polite">
          {s.note}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className="btn">
            <ArrowLeft size={18} /> 이전
          </button>
          <button type="button" onClick={() => setI((v) => Math.min(steps.length - 1, v + 1))} disabled={i === steps.length - 1} className="btn btn-primary">
            다음 <ArrowRight size={18} />
          </button>
          <button type="button" onClick={() => setI(0)} className="btn">
            <Replay size={18} /> 처음부터
          </button>
        </div>
      </div>
    </figure>
  );
}
