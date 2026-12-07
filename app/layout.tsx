import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "함수 한눈에 보기 · 파이썬 함수 시각 설명",
  description: "함수 정의, 매개변수, return, 리스트·딕셔너리 매개변수를 그림과 단계별 실행으로 배우고 퀴즈로 확인하는 웹앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
