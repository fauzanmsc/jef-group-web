import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const logoCache: Record<string, string> = {};

async function getLogoDataUrl(filename: string) {
  if (logoCache[filename]) return logoCache[filename];
  try {
    const filePath = path.join(process.cwd(), "public", "images", filename);
    const buf = await readFile(filePath);
    logoCache[filename] = `data:image/png;base64,${buf.toString("base64")}`;
    return logoCache[filename];
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const isJsc = searchParams.get("brand") === "jsc";
  const rawTitle =
    searchParams.get("title")?.trim() ||
    (isJsc ? "JEF Social Commerce" : "Kreator Tumbuh. Brand Melesat.");
  const rawSection =
    searchParams.get("section")?.trim() ||
    (isJsc ? "TIKTOK SHOP MCN & TAP" : "TIKTOK LIVE ENTERTAINMENT");
  const rawDesc =
    searchParams.get("desc")?.trim() ||
    (isJsc
      ? "Agency MCN & TAP TikTok Shop yang menghubungkan kreator afiliasi dan seller lewat konten produk serta live selling."
      : "Jaringan kreator TikTok LIVE, social commerce TikTok Shop, produksi studio kreatif, dan kolaborasi KOL.");

  const title = rawTitle.slice(0, 72);
  const section = rawSection.toUpperCase().slice(0, 42);
  const desc = rawDesc.slice(0, 145);
  const titleSize = title.length > 40 ? 50 : title.length > 26 ? 58 : 68;
  const logoSrc = await getLogoDataUrl(
    isJsc ? "logo/logo-jsc-border.png" : "logo-jef-gold-white.png",
  );

  const bgGradient = isJsc
    ? "radial-gradient(circle at 12% 14%, rgba(246, 203, 85, 0.28), transparent 48%), radial-gradient(circle at 88% 82%, rgba(199, 145, 24, 0.28), transparent 52%)"
    : "radial-gradient(circle at 12% 14%, rgba(37, 244, 238, 0.24), transparent 46%), radial-gradient(circle at 88% 82%, rgba(254, 44, 85, 0.3), transparent 50%), radial-gradient(circle at 75% 18%, rgba(246, 190, 79, 0.14), transparent 42%)";

  const topBar = isJsc
    ? "linear-gradient(90deg, #FFF1BA 0%, #E6B842 52%, #B88416 100%)"
    : "linear-gradient(90deg, #25F4EE 0%, #FE2C55 55%, #F6BE4F 100%)";

  const accentColor = isJsc ? "#F6CB55" : "#25F4EE";
  const pillBorder = isJsc
    ? "rgba(246, 203, 85, 0.65)"
    : "rgba(254, 44, 85, 0.65)";
  const pillBg = isJsc
    ? "rgba(230, 184, 66, 0.16)"
    : "rgba(254, 44, 85, 0.18)";
  const dotColor = isJsc ? "#F6CB55" : "#FE2C55";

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
          backgroundColor: isJsc ? "#080706" : "#07070b",
          backgroundImage: bgGradient,
          padding: "56px 68px 48px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            backgroundImage: topBar,
          }}
        />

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
                alt={isJsc ? "JEF Social Commerce" : "JEF Group"}
                height={isJsc ? 62 : 52}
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
                {isJsc ? "JEF Social Commerce" : "JEF Group"}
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
              backgroundColor: pillBg,
              border: `1.5px solid ${pillBorder}`,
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
                backgroundColor: dotColor,
              }}
            />
            {isJsc ? "MCN BUSINESS" : "LIVE NETWORK"}
          </div>
        </div>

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
              color: accentColor,
            }}
          >
            <div
              style={{
                width: "24px",
                height: "3px",
                backgroundColor: accentColor,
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
              color: isJsc ? "#ccc2ae" : "#b7b9cf",
              maxWidth: "920px",
              display: "flex",
            }}
          >
            {desc}
          </div>
        </div>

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
              {isJsc ? "JEF Social Commerce (JSC)" : "JEF Group"}
            </div>
            <div
              style={{
                fontSize: "18px",
                color: isJsc ? "#a69c88" : "#9a9cb5",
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
              color: accentColor,
            }}
          >
            {isJsc
              ? "MCN · TAP · Live Selling · Affiliate"
              : "TikTok LIVE · Shop · Studio · KOL"}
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
