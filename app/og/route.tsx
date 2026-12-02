import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "Skill Axom";
  const locale = searchParams.get("locale") ?? "en";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "#1F5C45",
          color: "#FAF7F0",
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 700 }}>Skill Axom</div>
        <div style={{ fontSize: 52, fontWeight: 800, marginTop: 24, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ fontSize: 24, marginTop: 24, color: "#C9A227" }}>
          {locale === "as" ? "অসমীয়াত AI শিকক" : "Learn AI in Assamese"}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}