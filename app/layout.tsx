import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "함수 한눈에 보기 · 파이썬 함수 시각 설명",
  description: "함수 정의, 매개변수, return, 리스트·딕셔너리 매개변수를 그림과 단계별 실행으로 배우고 퀴즈로 확인하는 웹앱",
};

// 한글 글자는 구글 폰트의 unicode-range 조각으로 필요한 만큼만 내려받는다 (next/font 는 한글 조각을 못 받음)
const FONTS =
  "https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+KR:wght@400;500;700&family=Nanum+Pen+Script&display=swap";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
