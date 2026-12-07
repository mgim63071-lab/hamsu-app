import { questions } from "../../../data/quiz";
import { answerKey } from "../../../data/answers";

// 학생의 답안을 받아 서버에서 채점하고, 결과를 구글 시트(.env 의 SHEET_URL)에 한 행으로 저장한다.
// - 정답표(data/answers.ts)는 서버에서만 읽으므로 브라우저에서 볼 수 없다.
// - 점수는 화면이 보낸 값이 아니라 서버가 직접 계산한다.
// - 시트 주소(SHEET_URL)도 서버에서만 쓰이므로 브라우저에 노출되지 않는다.

const POINT = 20;

function fail(status: number, message: string) {
  return Response.json({ ok: false, message }, { status });
}

function str(v: unknown, min: number, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t.length >= min && t.length <= max ? t : null;
}

export async function POST(request: Request) {
  const sheetUrl = process.env.SHEET_URL;
  if (!sheetUrl) {
    console.error("[submit] SHEET_URL 이 없습니다. 내 컴퓨터: .env 파일을 만들고 npm run dev 를 다시 실행 / Vercel: Settings → Environment Variables 에 등록하고 Redeploy");
    return fail(500, "서버 설정이 끝나지 않아 지금은 제출할 수 없습니다.");
  }

  // 선택: 문제풀이 가능 시간 제한 (.env 에 QUIZ_OPENS_AT / QUIZ_CLOSES_AT 이 있을 때만)
  const now = Date.now();
  const opens = process.env.QUIZ_OPENS_AT ? Date.parse(process.env.QUIZ_OPENS_AT) : NaN;
  const closes = process.env.QUIZ_CLOSES_AT ? Date.parse(process.env.QUIZ_CLOSES_AT) : NaN;
  if (!Number.isNaN(opens) && now < opens) return fail(403, "아직 문제풀이 기간이 아닙니다.");
  if (!Number.isNaN(closes) && now > closes) return fail(403, "문제풀이 기간이 끝났습니다.");

  const text = await request.text();
  if (text.length > 4000) return fail(413, "요청이 너무 큽니다.");
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "요청 형식이 올바르지 않습니다.");
  }

  // ── 입력 검사 (화면의 검사를 우회해서 보내는 요청도 막는다)
  const studentId = str(body.studentId, 5, 12);
  if (!studentId || !/^[0-9]+$/.test(studentId)) return fail(400, "학번은 숫자 5~12자리로 입력해 주세요.");
  const name = str(body.name, 1, 30);
  if (!name) return fail(400, "이름을 입력해 주세요.");
  const dept = str(body.dept, 1, 40);
  if (!dept) return fail(400, "학과를 입력해 주세요.");

  const answers = body.answers;
  if (!Array.isArray(answers) || answers.length !== questions.length) return fail(400, "답안 형식이 올바르지 않습니다.");
  for (const a of answers) {
    if (typeof a !== "number" || !Number.isInteger(a)) return fail(400, "모든 문제의 답을 선택해 주세요.");
  }

  const rawComments = body.comments;
  if (!Array.isArray(rawComments) || rawComments.length !== 2) return fail(400, "칭찬 코멘트를 2개 모두 써 주세요.");
  const comment1 = str(rawComments[0], 2, 200);
  const comment2 = str(rawComments[1], 2, 200);
  if (!comment1 || !comment2) return fail(400, "칭찬 코멘트는 각각 2~200자로 써 주세요.");

  // ── 채점: 문제당 20점
  const nums = answers as number[];
  const details = questions.map((q, i) => {
    const key = answerKey[i];
    const picked = nums[i];
    if (picked < 0 || picked >= q.choices.length) return null;
    return { correct: picked === key.answer, answer: key.answer, explanation: key.explanation };
  });
  if (details.some((d) => d === null)) return fail(400, "선택한 답이 올바르지 않습니다.");
  const checked = details as { correct: boolean; answer: number; explanation: string }[];
  const scores: number[] = checked.map((d) => (d.correct ? POINT : 0));
  const total = scores.reduce((a, b) => a + b, 0);

  // ── 구글 시트로 보내기 (제출 일시는 시트 쪽에서 한국시간으로 기록)
  const row = {
    studentId,
    name,
    dept,
    scores,
    total,
    picked: nums.map((n) => n + 1).join(","),
    comment1,
    comment2,
  };
  try {
    const response = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const answer: unknown = await response.json().catch(() => null);
    const result = typeof answer === "object" && answer !== null ? (answer as { result?: unknown }).result : undefined;
    if (response.ok && result === "duplicate") return fail(409, "이미 제출한 학번입니다. 한 번만 제출할 수 있어요.");
    if (!(response.ok && result === "ok")) {
      console.error("[submit] 시트가 저장하지 못했습니다. 상태:", response.status, "응답:", JSON.stringify(answer));
      return fail(502, "결과를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    }
  } catch (error) {
    console.error("[submit] 시트에 연결하지 못했습니다:", error instanceof Error ? error.name : error);
    return fail(502, "결과를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.");
  }

  return Response.json({ ok: true, scores, total, details: checked });
}
