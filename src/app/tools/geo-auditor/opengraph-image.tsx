import { ImageResponse } from "next/og";

export const alt =
  "Live AI Crawler Retrievability & Googlebot 2 MB HTML Limit Auditor by Mustafa Durgun";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function GeoAuditorOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111315",
          padding: "56px 64px",
          color: "#FAF9F6",
          borderTop: "12px solid #4DA3FF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width="48"
              height="48"
            >
              <rect width="64" height="64" rx="14" fill="#1B1F24" />
              <path
                fill="#FAF9F6"
                d="M7.5 46.5L14.7 17.5H21.2L24.5 29.8L30.8 17.5H37.2L30.0 46.5H24.2L28.8 28.0L23.5 38.2H20.8L18.2 28.0L13.6 46.5H7.5Z"
              />
              <path
                fill="#4DA3FF"
                d="M40.8 17.5H45.2C53.6 17.5 57.6 23.0 55.5 32.0C53.4 41.0 46.8 46.5 38.2 46.5H33.6L35.0 40.9H39.0C44.5 40.9 48.3 37.5 49.5 32.0C50.7 26.5 48.2 23.1 43.2 23.1H39.4L40.8 17.5Z"
              />
            </svg>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#FAF9F6" }}>
              mustafadurgun.dev/tools/geo-auditor
            </span>
          </div>

          <div
            style={{
              border: "1px solid #4DA3FF",
              backgroundColor: "rgba(77, 163, 255, 0.14)",
              color: "#4DA3FF",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            LIVE FREE DIAGNOSTIC
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              maxWidth: 980,
            }}
          >
            AI Crawler Retrievability &amp; Googlebot 2 MB HTML Limit Auditor
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.4,
              color: "#CBD5E1",
              maxWidth: 920,
            }}
          >
            Paste any public URL to inspect raw non-JS HTML extraction, uncompressed byte weight vs. Googlebot&apos;s 2 MB cutoff, JSON-LD parsing, and RFC 9309 robots.txt rules across 11 AI bots.
          </div>
        </div>

        <div style={{ display: "flex", gap: 18 }}>
          {[
            { label: "HTML LIMIT", value: "2 MB Cutoff Check" },
            { label: "AI BOTS", value: "11 Search & Training" },
            { label: "STRUCTURED DATA", value: "Raw JSON-LD Audit" },
            { label: "ROBOTS ENGINE", value: "Strict RFC 9309" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#1B1F23",
                border: "1px solid #2D333B",
                borderRadius: 14,
                padding: "16px 20px",
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#94A3B8",
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  marginTop: 6,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#4DA3FF",
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
