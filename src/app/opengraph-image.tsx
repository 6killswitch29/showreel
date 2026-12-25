import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";

const { profile } = resume;

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * 링크 미리보기 이미지. 표지(Hero)를 그대로 줄인 모양이고 빌드할 때 한 번 만들어진다.
 *
 * 글꼴 파일을 따로 두는 이유: ImageResponse는 woff2를 못 읽어서 `next/font`가 받은 파일을
 * 쓸 수 없다. 용량 때문에 제목 서체 한 벌만 둔다(라이선스: assets/Hahmlet-OFL.txt).
 */
export default async function Image() {
  const hahmlet = await readFile(join(process.cwd(), "assets/Hahmlet-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px 80px",
          // CSS 변수를 못 읽는다. globals.css의 `--cover`와 같은 값으로 유지한다.
          background: "#2536c8",
          color: "#fff",
          fontFamily: "Hahmlet",
        }}
      >
        <div style={{ fontSize: 220, lineHeight: 1, letterSpacing: "-0.03em" }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 48, fontSize: 52 }}>{profile.headline}</div>
        {profile.specialty && (
          <div style={{ marginTop: 12, fontSize: 30, color: "rgba(255,255,255,0.75)" }}>
            {profile.specialty}
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Hahmlet", data: hahmlet, weight: 700, style: "normal" }],
    },
  );
}
