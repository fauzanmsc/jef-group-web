import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

let cachedLogoDataUrl: string | null = null;

async function getLogoDataUrl() {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      "logo-jef-gold-white.png",
    );
    const buf = await readFile(filePath);
    cachedLogoDataUrl = `data:image/png;base64,${buf.toString("base64")}`;
    return cachedLogoDataUrl;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTitle =
    searchParams.get("title")?.trim() || "Kreator Tumbuh. Brand Melesat.";
  const rawSection =
    searchParams.get("section")?.trim() || "TIKTOK LIVE ENTERTAINMENT";
  const rawDesc =
    searchParams.get("desc")?.trim() ||
    "Jaringan kreator TikTok LIVE, social commerce TikTok Shop, produksi studio kreatif, dan kolaborasi KOL.";

  const title = rawTitle.slice(0, 72);
  const section = rawSection.toUpperCase().slice(0, 40);
  const desc = rawDesc.slice(0, 145);
  const titleSize = title.length > 40 ? 50 : title.length > 26 ? 58 : 68;
  const logoSrc = await getLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#07070b",
          backgroundImage:
            "radial-gradient(circle at 12% 14%, rgba(37, 244, 238, 0.24), transparent 46%), radial-gradient(circle at 88% 82%, rgba(254, 44, 85, 0.3), transparent 50%), radial-gradient(circle at 75% 18%, rgba(246, 190, 79, 0.14), transparent 42%)",
          padding: "56px 68px 48px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top gradient bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundImage:
              "linear-gradient(90deg, #25F4EE 0%, #FE2C55 55%, #F6BE4F 100%)",
          }}
        />

        {/* Header Row: Official Logo + LIVE Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt="JEF Group"
                height={52}
                style={{ objectFit: "contain" }}
              />
            ) : (
              <div
                style={{
                  fontSize: "34px",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                }}
              >
                JEF Group
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(254, 44, 85, 0.18)",
              border: "1.5px solid rgba(254, 44, 85, 0.65)",
              fontSize: "17px",
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#FE2C55",
              }}
            />
            LIVE NETWORK
          </div>
        </div>

        {/* Main Center Content: Section Tag + Dynamic Page Title + Subtitle */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "18px",
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#25F4EE",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "3px",
                backgroundColor: "#25F4EE",
                borderRadius: "4px",
              }}
            />
            {section}
          </div>

          <div
            style={{
              fontSize: `${titleSize}px`,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              display: "flex",
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#b7b9cf",
              maxWidth: "920px",
              display: "flex",
            }}
          >
            {desc}
          </div>
        </div>

        {/* Footer Row: Website Name & Ecosystem Pillars */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              JEF Group
            </div>
            <div
              style={{
                fontSize: "18px",
                color: "#9a9cb5",
              }}
            >
              · PT. Juara Entertainment Film
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "17px",
              fontWeight: 700,
              color: "#25F4EE",
            }}
          >
            TikTok LIVE · Shop · Studio · KOL
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
