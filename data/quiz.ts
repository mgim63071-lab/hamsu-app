// 화면에 보여 주는 문제 (정답은 들어 있지 않습니다 → 정답은 서버 전용 data/answers.ts)
export type Question = {
  id: number;
  title: string;
  code: string;
  ask: string;
  choices: string[];
};

export const questions: Question[] = [
  {
    id: 1,
    title: "return 읽기",
    code: `def add(a, b):
    return a + b

print(add(2, 3))`,
    ask: "화면에 출력되는 값은?",
    choices: ["23", "5", "add(2, 3)", "None"],
  },
  {
    id: 2,
    title: "매개변수와 인자",
    code: `def hello(name):
    print("안녕", name)

hello("민수")`,
    ask: "매개변수는 어느 것이고, 인자는 어느 것일까요?",
    choices: [
      "매개변수 hello, 인자 name",
      "매개변수 \"민수\", 인자 name",
      "매개변수 name, 인자 \"민수\"",
      "매개변수 print, 인자 hello",
    ],
  },
  {
    id: 3,
    title: "return이 없으면?",
    code: `def f(x):
    y = x * 2

print(f(4))`,
    ask: "화면에 출력되는 값은?",
    choices: ["None", "8", "4", "y"],
  },
  {
    id: 4,
    title: "리스트를 매개변수로",
    code: `def first(nums):
    return nums[0]

print(first([7, 8, 9]))`,
    ask: "화면에 출력되는 값은? (번호는 0부터 셉니다)",
    choices: ["8", "9", "[7, 8, 9]", "7"],
  },
  {
    id: 5,
    title: "딕셔너리를 매개변수로",
    code: `def get_age(info):
    return info["age"]

me = {"name": "민수", "age": 20}
print(get_age(me))`,
    ask: "화면에 출력되는 값은?",
    choices: ["민수", "20", "age", "{\"name\": \"민수\", \"age\": 20}"],
  },
];
