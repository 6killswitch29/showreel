import type { Metadata } from "next";
import { Hahmlet, IBM_Plex_Sans_KR } from "next/font/google";
import { LenisProvider } from "@/lib/lenis";
import { MotionProvider } from "@/lib/motion-provider";
import { resume } from "@/data/resume";
import "./globals.css";

/*
 * 한글 글리프가 있는 폰트만 쓴다. 한글은 Google Fonts가 유니코드 구간별로 잘게 나눠 두어
 * 페이지에 실제로 나온 글자의 조각만 받는다. `subsets`는 미리 받을(preload) 라틴 조각이다.
 */

/** 이름 · 제목용 한글 세리프. 가변 폰트라 굵기를 따로 받지 않는다. */
const hahmlet = Hahmlet({
  variable: "--font-hahmlet",
  subsets: ["latin"],
});

/** 본문 · UI용. 굵기마다 파일이 따로라 두 벌만 받는다. */
const plex = IBM_Plex_Sans_KR({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const { profile } = resume;

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.headline}`,
  description: profile.summary,
  openGraph: {
    title: `${profile.name} | ${profile.headline}`,
    description: profile.summary,
    type: "profile",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${hahmlet.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <LenisProvider>{children}</LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
