"use client";

import { useState } from "react";
import { questions } from "../data/quiz";
import { Send } from "./icons";

type Result = {
  scores: number[];
  total: number;
  details: { correct: boolean; answer: number; explanation: string }[];
};

// 빨간 펜 채점 표시: 맞으면 동그라미, 틀리면 빗금
function Mark({ ok }: { ok: boolean }) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="var(--color-red)" strokeWidth="3" strokeLinecap="round" aria-hidden="true" className="shrink-0">
      {ok ? <path d="M17 4.5c8.6-.4 13.8 5 12.6 12.2-1.2 7.4-8.4 12.4-15.4 11.2C7 26.6 3.8 19.6 5.6 13.2 7.2 7.6 12 5.2 19 6" /> : <path d="M8 27 26 7" />}
    </svg>
  );
}

const MAX_COMMENT = 200;

export function QuizForm() {
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [comments, setComments] = useState(["", ""]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  function validate(): string {
    if (!/^[0-9]{5,12}$/.test(studentId.trim())) return "학번은 숫자 5~12자리로 입력해 주세요.";
    if (name.trim().length < 1 || name.trim().length > 30) return "이름을 입력해 주세요.";
    if (dept.trim().length < 1 || dept.trim().length > 40) return "학과를 입력해 주세요.";
    const missing = answers.findIndex((a) => a === null);
    if (missing >= 0) return `${missing + 1}번 문제의 답을 선택해 주세요.`;
    for (let i = 0; i < 2; i++) {
      const c = comments[i].trim();
      if (c.length < 2) return `칭찬 코멘트 ${i + 1}을(를) 2자 이상 써 주세요.`;
      if (c.length > MAX_COMMENT) return `칭찬 코멘트 ${i + 1}은(는) ${MAX_COMMENT}자 이하로 써 주세요.`;
    }
    return "";
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const problem = validate();
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: studentId.trim(), name: name.trim(), dept: dept.trim(), answers, comments: comments.map((c) => c.trim()) }),
      });
      const data: unknown = await res.json().catch(() => null);
      if (res.ok && data && typeof data === "object" && (data as { ok?: unknown }).ok === true) {
        setResult(data as Result & { ok: true });
        window.scrollTo({ top: document.getElementById("quiz")?.offsetTop ?? 0, behavior: "smooth" });
      } else {
        const msg = data && typeof data === "object" && typeof (data as { message?: unknown }).message === "string" ? (data as { message: string }).message : "제출하지 못했습니다. 잠시 후 다시 시도해 주세요.";
        setError(msg);
      }
    } catch {
      setError("인터넷 연결을 확인하고 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div className="panel p-5 sm:p-6" role="status">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="relative">
            <svg viewBox="0 0 220 110" className="absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]" fill="none" stroke="var(--color-red)" strokeWidth="3" strokeLinecap="round" aria-hidden="true" preserveAspectRatio="none">
              <path d="M110 6C52 4 8 24 10 56c2 34 52 50 108 48 56-2 94-22 92-52C208 22 160 8 100 10" />
            </svg>
            <div className="relative px-5 py-2 font-display text-6xl leading-none tabular-nums sm:text-7xl">
              {result.total}
              <span className="ml-1 text-2xl text-ink-soft">/ 100</span>
            </div>
          </div>
          <div>
            <p className="m-0 font-bold">제출이 완료되었어요</p>
            <p className="m-0 text-sm text-ink-soft">결과는 구글시트에 저장되었어요. 같은 학번으로는 다시 제출할 수 없습니다.</p>
          </div>
        </div>
        <ol className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
          {questions.map((q, i) => {
            const d = result.details[i];
            return (
              <li key={q.id} className={`flex gap-3 rounded-lg border-[1.5px] p-3 ${d.correct ? "border-rule bg-sheet" : "border-red bg-red-soft"}`}>
                <Mark ok={d.correct} />
                <div className="min-w-0">
                  <div className="font-bold">
                    {q.id}번 {q.title} <span className="font-code text-sm font-medium text-ink-soft">{result.scores[i]}점</span>
                  </div>
                  {!d.correct && (
                    <div className="mt-0.5 text-sm">
                      정답: <span className="font-code font-medium">{q.choices[d.answer]}</span>
                    </div>
                  )}
                  <div className="mt-1 max-w-[68ch] text-sm text-ink-soft">{d.explanation}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-8" noValidate>
      <fieldset className="panel m-0 p-4 sm:p-5">
        <legend className="-ml-1 px-2 text-base font-bold">내 정보</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            학번
            <input className="input" inputMode="numeric" autoComplete="off" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="예: 20261234" maxLength={12} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            이름
            <input className="input" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            학과
            <input className="input" autoComplete="off" value={dept} onChange={(e) => setDept(e.target.value)} maxLength={40} />
          </label>
        </div>
      </fieldset>

      <section className="flex flex-col gap-5" aria-label="객관식 문제">
        <h3 className="m-0 text-lg font-bold">객관식 5문제 <span className="text-sm font-medium text-ink-soft">문제당 20점</span></h3>
        {questions.map((q, qi) => (
          <fieldset key={q.id} className="panel m-0 p-4 sm:p-5">
            <legend className="-ml-1 flex items-center gap-2 px-2 font-bold">
              <span className="grid h-7 min-w-7 place-items-center rounded-md bg-ink px-1.5 font-code text-sm text-paper">{q.id}</span>
              {q.title}
            </legend>
            <pre className="slip m-0 mb-4 overflow-x-auto px-4 py-3 font-code text-[14px] leading-7">{q.code}</pre>
            <p className="mb-3 mt-0 font-bold">{q.ask}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.choices.map((c, ci) => (
                <label key={ci} className={`opt ${answers[qi] === ci ? "opt-on" : ""}`}>
                  <input type="radio" name={`q${q.id}`} className="sr-only" checked={answers[qi] === ci} onChange={() => setAnswers((a) => a.map((v, k) => (k === qi ? ci : v)))} />
                  <span className="opt-no">{ci + 1}</span>
                  <span className="font-code text-[14px]">{c}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </section>

      <fieldset className="panel m-0 p-4 sm:p-5">
        <legend className="-ml-1 px-2 text-base font-bold">이 웹앱에 칭찬 한마디 2개</legend>
        <div className="flex flex-col gap-4">
          {[0, 1].map((i) => (
            <label key={i} className="flex flex-col gap-1.5 text-sm font-bold">
              칭찬 코멘트 {i + 1}
              <textarea className="input min-h-20 resize-y" rows={2} value={comments[i]} maxLength={MAX_COMMENT} onChange={(e) => setComments((c) => c.map((v, k) => (k === i ? e.target.value : v)))} placeholder="예: 그림으로 단계를 보여 줘서 이해하기 쉬웠어요!" />
              <span className="self-end font-code text-xs font-normal text-ink-soft tabular-nums">{comments[i].length} / {MAX_COMMENT}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="m-0 rounded-lg border-[1.5px] border-red bg-red-soft px-4 py-3 text-sm font-bold text-red">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn btn-primary btn-lg self-start">
        <Send size={18} /> {busy ? "제출 중…" : "제출하기"}
      </button>
    </form>
  );
}
