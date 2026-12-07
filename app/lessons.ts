import type { Env, Lesson } from "./stepper-types";

const G = (vars: Env["vars"]): Env => ({ title: "바깥(전역)", kind: "global", vars });
const F = (title: string, vars: Env["vars"]): Env => ({ title, kind: "func", vars });
const FN = "<함수>";

/* 1) 함수 정의와 호출 */
export const defineLesson: Lesson = {
  code: `def greet():
    print("안녕하세요!")

greet()
greet()`,
  steps: [
    { line: 1, note: "def greet(): 는 'greet라는 이름의 함수를 만들어 둔다'는 뜻이에요. 만들기만 할 뿐, 안쪽 코드는 아직 실행되지 않아요.", env: [G({ greet: FN })], flash: ["greet"] },
    { line: 4, note: "greet() 처럼 괄호를 붙여 부르는 것을 '호출'이라고 해요. 호출하면 만들어 둔 함수 안으로 들어갑니다.", env: [G({ greet: FN }), F("greet() 실행 중", {})] },
    { line: 2, note: "함수 안의 코드가 실행되어 화면에 글자가 나왔어요.", env: [G({ greet: FN }), F("greet() 실행 중", {})], out: ["안녕하세요!"] },
    { line: 5, note: "함수가 끝나면 부른 자리로 돌아옵니다. 같은 함수를 또 부를 수 있어요. 한 번 만들어 두고 여러 번 쓰는 것이 함수의 장점!", env: [G({ greet: FN })], out: ["안녕하세요!"] },
    { line: 2, note: "두 번째 호출도 똑같이 실행됩니다.", env: [G({ greet: FN }), F("greet() 실행 중", {})], out: ["안녕하세요!", "안녕하세요!"] },
  ],
};

/* 2) 매개변수 · 인자 · return */
export const paramLesson: Lesson = {
  code: `def add(a, b):
    result = a + b
    return result

x = add(3, 5)
print(x)`,
  steps: [
    { line: 1, note: "add 함수를 만들어 둡니다. 괄호 안의 a, b가 '매개변수'(값을 받을 빈 상자)예요.", env: [G({ add: FN })], flash: ["add"] },
    { line: 5, note: "add(3, 5)를 호출! 괄호 안에 넣은 3, 5가 '인자'이고, 순서대로 a=3, b=5 상자에 들어갑니다.", env: [G({ add: FN }), F("add(3, 5) 실행 중", { a: "3", b: "5" })], flash: ["a", "b"] },
    { line: 2, note: "a + b = 3 + 5 = 8 을 result에 저장해요. result는 이 함수 안에서만 쓰는 '지역 변수'예요.", env: [G({ add: FN }), F("add(3, 5) 실행 중", { a: "3", b: "5", result: "8" })], flash: ["result"] },
    { line: 3, note: "return은 값을 부른 곳으로 '돌려주고' 함수를 끝냅니다.", env: [G({ add: FN }), F("add(3, 5) 실행 중", { a: "3", b: "5", result: "8" })], ret: "8" },
    { line: 5, note: "돌아온 값 8이 x에 저장됐어요. 함수가 끝나서 a, b, result 상자는 사라졌어요.", env: [G({ add: FN, x: "8" })], flash: ["x"] },
    { line: 6, note: "x에 든 8이 화면에 출력됩니다.", env: [G({ add: FN, x: "8" })], out: ["8"] },
  ],
};

/* 3) return 이 없으면 */
export const returnLesson: Lesson = {
  code: `def double(n):
    print(n * 2)

r = double(4)
print(r)`,
  steps: [
    { line: 1, note: "double 함수를 만들어 둡니다. 이 함수에는 return이 없어요.", env: [G({ double: FN })], flash: ["double"] },
    { line: 4, note: "double(4) 호출! n=4가 됩니다.", env: [G({ double: FN }), F("double(4) 실행 중", { n: "4" })], flash: ["n"] },
    { line: 2, note: "print는 화면에 '보여 주기만' 해요. 값을 부른 곳으로 돌려주는 것이 아니에요.", env: [G({ double: FN }), F("double(4) 실행 중", { n: "4" })], out: ["8"] },
    { line: 4, note: "return이 없으면 파이썬이 자동으로 None(아무 값도 없음)을 돌려줘요. 그래서 r에는 None이 들어갑니다.", env: [G({ double: FN, r: "None" })], out: ["8"], flash: ["r"] },
    { line: 5, note: "r을 출력하면 None! 화면에 8이 나온 것과 r에 8이 들어 있는 것은 다른 일이에요. 값을 받아 쓰고 싶다면 return을 쓰세요.", env: [G({ double: FN, r: "None" })], out: ["8", "None"] },
  ],
};

/* 4) 리스트를 매개변수로 */
const L = "scores";
const list3 = (hi?: number) => ({ list: ["70", "80", "90"], hi });
export const listLesson: Lesson = {
  code: `def total(nums):
    s = 0
    for n in nums:
        s = s + n
    return s

scores = [70, 80, 90]
print(total(scores))`,
  steps: [
    { line: 1, note: "total 함수를 만들어 둡니다. 매개변수는 nums 하나예요.", env: [G({ total: FN })], flash: ["total"] },
    { line: 7, note: "점수 3개를 리스트 하나에 담아 scores에 저장해요.", env: [G({ total: FN, [L]: list3() })], flash: [L] },
    { line: 8, note: "total(scores) 호출! 리스트 전체가 '하나의 매개변수' nums로 전달돼요. 값이 3개여도 매개변수는 1개입니다.", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3() })], flash: ["nums"] },
    { line: 2, note: "합계를 담을 s를 0으로 시작합니다.", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(), s: "0" })], flash: ["s"] },
    { line: 3, note: "for가 리스트의 첫 번째 값을 n에 꺼내요. n=70", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(0), s: "0", n: "70" })], flash: ["n"] },
    { line: 4, note: "s = 0 + 70 = 70", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(0), s: "70", n: "70" })], flash: ["s"] },
    { line: 3, note: "두 번째 값을 꺼내요. n=80", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(1), s: "70", n: "80" })], flash: ["n"] },
    { line: 4, note: "s = 70 + 80 = 150", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(1), s: "150", n: "80" })], flash: ["s"] },
    { line: 3, note: "세 번째 값을 꺼내요. n=90", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(2), s: "150", n: "90" })], flash: ["n"] },
    { line: 4, note: "s = 150 + 90 = 240", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(2), s: "240", n: "90" })], flash: ["s"] },
    { line: 5, note: "리스트를 다 돌았으니 s의 값 240을 돌려주며 끝냅니다.", env: [G({ total: FN, [L]: list3() }), F("total(scores) 실행 중", { nums: list3(), s: "240", n: "90" })], ret: "240" },
    { line: 8, note: "돌아온 240을 print가 출력합니다.", env: [G({ total: FN, [L]: list3() })], out: ["240"] },
  ],
};

/* 5) 리스트는 원본이 바뀐다 */
const l2 = (a: string[], hi?: number) => ({ list: a, hi });
export const listMutateLesson: Lesson = {
  code: `def add_bonus(nums):
    nums.append(100)

scores = [70, 80]
add_bonus(scores)
print(scores)`,
  steps: [
    { line: 1, note: "add_bonus 함수를 만들어 둡니다.", env: [G({ add_bonus: FN })], flash: ["add_bonus"] },
    { line: 4, note: "scores에 점수 2개짜리 리스트를 저장해요.", env: [G({ add_bonus: FN, scores: l2(["70", "80"]) })], flash: ["scores"] },
    { line: 5, note: "add_bonus(scores) 호출! nums는 scores의 '복사본'이 아니라 같은 리스트를 가리켜요.", env: [G({ add_bonus: FN, scores: l2(["70", "80"]) }), F("add_bonus(scores) 실행 중", { nums: l2(["70", "80"]) })], flash: ["nums"] },
    { line: 2, note: "nums.append(100)으로 리스트 끝에 100을 추가했어요. 같은 리스트라서 바깥의 scores도 함께 바뀝니다!", env: [G({ add_bonus: FN, scores: l2(["70", "80", "100"], 2) }), F("add_bonus(scores) 실행 중", { nums: l2(["70", "80", "100"], 2) })], flash: ["nums", "scores"] },
    { line: 6, note: "함수는 return이 없지만, 리스트 원본이 바뀌었기 때문에 scores를 출력하면 [70, 80, 100]이 나와요.", env: [G({ add_bonus: FN, scores: l2(["70", "80", "100"], 2) })], out: ["[70, 80, 100]"] },
  ],
};

/* 6) 딕셔너리를 매개변수로 */
const menu = (hi?: string): { dict: [string, string][]; hi?: string } => ({ dict: [["\"피자\"", "12000"], ["\"콜라\"", "2000"]], hi });
export const dictLesson: Lesson = {
  code: `def calc_price(menu, name, count):
    price = menu[name]
    return price * count

menu = {"피자": 12000, "콜라": 2000}
print(calc_price(menu, "콜라", 3))`,
  steps: [
    { line: 1, note: "calc_price 함수를 만들어 둡니다. 매개변수는 menu, name, count 세 개예요.", env: [G({ calc_price: FN })], flash: ["calc_price"] },
    { line: 5, note: "딕셔너리는 'key → value' 짝의 모음이에요. 메뉴 이름(key)으로 가격(value)을 찾을 수 있어요.", env: [G({ calc_price: FN, menu: menu() })], flash: ["menu"] },
    { line: 6, note: "호출! 딕셔너리 전체가 menu 매개변수 하나로, \"콜라\"는 name으로, 3은 count로 들어가요.", env: [G({ calc_price: FN, menu: menu() }), F("calc_price(...) 실행 중", { menu: menu(), name: "\"콜라\"", count: "3" })], flash: ["menu", "name", "count"] },
    { line: 2, note: "menu[name] = menu[\"콜라\"] → key \"콜라\"에 짝지어진 값 2000을 꺼내 price에 저장해요.", env: [G({ calc_price: FN, menu: menu() }), F("calc_price(...) 실행 중", { menu: menu("\"콜라\""), name: "\"콜라\"", count: "3", price: "2000" })], flash: ["price"] },
    { line: 3, note: "price * count = 2000 * 3 = 6000을 돌려줍니다.", env: [G({ calc_price: FN, menu: menu() }), F("calc_price(...) 실행 중", { menu: menu("\"콜라\""), name: "\"콜라\"", count: "3", price: "2000" })], ret: "6000" },
    { line: 6, note: "돌아온 6000을 print가 출력합니다.", env: [G({ calc_price: FN, menu: menu() })], out: ["6000"] },
  ],
};
