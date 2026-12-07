// 서버 전용: 정답과 해설. app/api/submit/route.ts 에서만 불러옵니다 (브라우저로 가지 않음).
// answer 는 choices 의 번호(0부터)입니다.
export const answerKey: { answer: number; explanation: string }[] = [
  { answer: 1, explanation: "add(2, 3)은 2 + 3 = 5를 return 하고, print가 그 5를 출력합니다. (숫자를 이어 붙인 23이 아니라 더한 값 5)" },
  { answer: 2, explanation: "함수를 만들 때 괄호 안의 이름(name)이 매개변수, 함수를 부를 때 넣는 값(\"민수\")이 인자입니다." },
  { answer: 0, explanation: "return이 없는 함수는 자동으로 None을 돌려줍니다. y = x * 2 는 계산만 하고 값을 돌려주지 않아요." },
  { answer: 3, explanation: "nums[0]은 리스트의 첫 번째(0번) 값입니다. 리스트 [7, 8, 9]에서 0번은 7이에요." },
  { answer: 1, explanation: "info[\"age\"]는 딕셔너리에서 key \"age\"에 짝지어진 값 20을 꺼냅니다." },
];
