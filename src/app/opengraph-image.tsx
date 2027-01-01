import { ImageResponse } from "next/og";

export const alt =
  "Mustafa Durgun — Technical SEO, GEO & AI-Native Growth Marketer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          padding: "56px 64px",
          color: "#111315",
          borderTop: "12px solid #0066CC",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width="52"
              height="52"
            >
              <rect width="64" height="64" rx="14" fill="#111315" />
              <path fill="#FAF9F6" d="M7.0 46L18.2 18H24.4L13.2 46H7.0Z" />
              <path fill="#FAF9F6" d="M17.0 46L28.2 18H34.4L23.2 46H17.0Z" />
              <path
                fill="#4DA3FF"
                d="M37.4 18H42.2C51.1 18 56.8 23.4 56.8 32C56.8 40.6 51.1 46 42.2 46H29.4V42.4L35.8 26.4V40.6H41.9C47.3 40.6 50.6 37.3 50.6 32C50.6 26.7 47.3 23.4 41.9 23.4H35.24L37.4 18Z"
              />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: "#111315" }}>
                Mustafa Durgun
              </span>
              <span style={{ fontSize: 16, color: "#475059" }}>
                mustafadurgun.dev · UTC+3 (EMEA/UK + US ET)
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#0066CC",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Open to Remote Roles
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#111315",
              maxWidth: 980,
            }}
          >
            Technical SEO, GEO &amp; Paid Growth—backed by production Next.js shipping.
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.4,
              color: "#475059",
              maxWidth: 920,
            }}
          >
            SEAR Case Studies · Live 1-Click AI Crawler &amp; 2 MB HTML Limit Auditor · 25 Technical SEO &amp; GEO Benchmarks
          </div>
        </div>

        {/* Bottom Anchored Proof Strip */}
        <div style={{ display: "flex", gap: 20 }}>
          {[
            { label: "MANAGED META ADS", value: "$200K+ (13 Accounts)" },
            { label: "DR. WELL CPA CUT", value: "-21.3% · 1,465 Leads" },
            { label: "LIVE CLIENT BUILD", value: "karavanyapi.com SSR" },
            { label: "ENGLISH VERIFIED", value: "C1 Advanced (EF SET)" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#FFFFFF",
                border: "1px solid #E4E1D9",
                borderRadius: 14,
                padding: "18px 20px",
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#59626C",
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  marginTop: 6,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#0066CC",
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
