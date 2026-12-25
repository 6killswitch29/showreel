import type { Metadata } from "next";
import { LenisProvider } from "@/lib/lenis";
import { MotionProvider } from "@/lib/motion-provider";
import { SITE_URL } from "@/lib/site";
import { resume } from "@/data/resume";
import "./globals.css";

const { profile } = resume;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // 페이지마다 자기 주소로 풀린다.
  alternates: { canonical: "./" },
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
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <LenisProvider>{children}</LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
