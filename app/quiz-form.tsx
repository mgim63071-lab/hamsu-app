"use client";

import { useState } from "react";
import { questions } from "../data/quiz";

type Result = {
  scores: number[];
  total: number;
  details: { correct: boolean; answer: number; explanation: string }[];
};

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
      <div className="rounded-2xl border border-line bg-card p-5 shadow-sm" role="status">
        <div className="text-center">
          <div className="text-sm text-muted">제출이 완료되었습니다 🎉</div>
          <div className="my-2 text-5xl font-extrabold text-accent">{result.total}<span className="text-2xl text-muted"> / 100점</span></div>
        </div>
        <ol className="mt-4 flex flex-col gap-3">
          {questions.map((q, i) => {
            const d = result.details[i];
            return (
              <li key={q.id} className={`rounded-xl border p-3 ${d.correct ? "border-green-300 bg-green-50 text-green-950" : "border-red-300 bg-red-50 text-red-950"}`}>
                <div className="font-bold">
                  {d.correct ? "⭕" : "❌"} {q.id}번 {q.title} — {result.scores[i]}점
                </div>
                {!d.correct && <div className="mt-1 text-sm">정답: {q.choices[d.answer]}</div>}
                <div className="mt-1 text-sm">{d.explanation}</div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-center text-sm text-muted">결과는 구글시트에 저장되었어요. 같은 학번으로는 다시 제출할 수 없습니다.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6" noValidate>
      <fieldset className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
        <legend className="px-2 text-base font-bold">① 내 정보</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm font-bold">
            학번
            <input className="input" inputMode="numeric" autoComplete="off" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="예: 20261234" maxLength={12} />
          </label>
          <label className="flex flex-col gap-1 text-sm font-bold">
            이름
            <input className="input" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
          </label>
          <label className="flex flex-col gap-1 text-sm font-bold">
            학과
            <input className="input" autoComplete="off" value={dept} onChange={(e) => setDept(e.target.value)} maxLength={40} />
          </label>
        </div>
      </fieldset>

      <section className="flex flex-col gap-4" aria-label="객관식 문제">
        <h3 className="text-base font-bold">② 객관식 5문제 (문제당 20점)</h3>
        {questions.map((q, qi) => (
          <fieldset key={q.id} className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
            <legend className="px-2 font-bold">
              {q.id}번 · {q.title}
            </legend>
            <pre className="m-0 mb-3 overflow-x-auto rounded-xl bg-code p-3 font-mono text-[14px] leading-7 text-code-fg">{q.code}</pre>
            <p className="mb-2 font-bold">{q.ask}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.choices.map((c, ci) => (
                <label key={ci} className={`choice ${answers[qi] === ci ? "choice-on" : ""}`}>
                  <input type="radio" name={`q${q.id}`} className="sr-only" checked={answers[qi] === ci} onChange={() => setAnswers((a) => a.map((v, k) => (k === qi ? ci : v)))} />
                  <span className="choice-no">{ci + 1}</span>
                  <span className="font-mono text-[14px]">{c}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </section>

      <fieldset className="rounded-2xl border border-line bg-card p-4 shadow-sm sm:p-5">
        <legend className="px-2 text-base font-bold">③ 이 웹앱에 칭찬 한마디 (2개)</legend>
        <div className="flex flex-col gap-3">
          {[0, 1].map((i) => (
            <label key={i} className="flex flex-col gap-1 text-sm font-bold">
              칭찬 코멘트 {i + 1}
              <textarea className="input min-h-20" rows={2} value={comments[i]} maxLength={MAX_COMMENT} onChange={(e) => setComments((c) => c.map((v, k) => (k === i ? e.target.value : v)))} placeholder="예: 그림으로 단계를 보여 줘서 이해하기 쉬웠어요!" />
              <span className="self-end text-xs font-normal text-muted">{comments[i].length} / {MAX_COMMENT}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-800">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn btn-primary btn-lg">
        {busy ? "제출 중…" : "제출하기"}
      </button>
    </form>
  );
}
