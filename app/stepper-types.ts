// 단계별 실행 화면에서 쓰는 데이터 모양
export type Val =
  | string
  | { list: string[]; hi?: number }
  | { dict: [string, string][]; hi?: string };

export type Env = {
  title: string;
  kind: "global" | "func";
  vars: Record<string, Val>;
};

export type Step = {
  line: number; // 강조할 코드 줄 (1부터, 0이면 없음)
  note: string; // 이번 단계 설명
  env: Env[]; // 변수 상자들
  out?: string[]; // 화면 출력
  flash?: string[]; // 방금 바뀐 변수 이름
  ret?: string; // return 으로 돌려주는 값
};

export type Lesson = { code: string; steps: Step[] };
