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
          borderTop: "12px solid #6EE7B7",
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
              width="46"
              height="46"
            >
              <rect width="64" height="64" rx="14" fill="#1B1F23" />
              <path
                fill="#FAF9F6"
                d="M12.5 16H20.5L30.5 30.8V43.4L20 27.9V48H12.5Z"
              />
              <path
                fill="#58C4A3"
                d="M51.5 16H43.5L33.5 30.8V43.4L44 27.9V48H51.5Z"
              />
            </svg>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#FAF9F6" }}>
              mustafadurgun.dev/tools/geo-auditor
            </span>
          </div>

          <div
            style={{
              border: "1px solid #6EE7B7",
              backgroundColor: "rgba(110, 231, 183, 0.12)",
              color: "#6EE7B7",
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
                  color: "#6EE7B7",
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
