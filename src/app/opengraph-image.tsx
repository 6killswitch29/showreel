import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";

const { profile } = resume;

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * 링크 미리보기 이미지. 메인 첫 화면을 줄인 모양이고 빌드할 때 한 번 만들어진다.
 * ImageResponse는 woff2와 CSS 변수를 못 읽는다. 그래서 글꼴은 패키지의 otf를 직접 읽고,
 * 색은 globals.css의 `--ink` · `--muted` · `--accent`와 같은 값으로 유지한다.
 */
export default async function Image() {
  const pretendard = await readFile(
    join(process.cwd(), "node_modules/pretendard/dist/public/static/Pretendard-ExtraBold.otf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "#fff",
          color: "#17181c",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ fontSize: 200, lineHeight: 1, letterSpacing: "-0.06em" }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 36, fontSize: 52, letterSpacing: "-0.02em" }}>
          {profile.headline}
        </div>
        <div style={{ marginTop: 44, height: 6, background: "#17181c" }} />
        {profile.specialty && (
          <div style={{ marginTop: 32, fontSize: 32, color: "#1a56c4" }}>
            {profile.specialty}
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Pretendard", data: pretendard, weight: 800, style: "normal" }],
    },
  );
}
