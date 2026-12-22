import { ImageResponse } from "next/og";

export const alt = "RingFlow: Every Call. A Smarter Connection.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1B274A",
          padding: "72px 80px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "#F38C2B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#1B274A" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
              Ring<span style={{ color: "#F38C2B" }}>Flow</span>
            </div>
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#E7D7BA", textTransform: "uppercase" }}>
              Call Automation Workflows
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>
            Never Miss a Business Enquiry Again.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#E7D7BA" }}>Every Call. A Smarter Connection.</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 20, color: "rgba(255,255,255,0.75)" }}>
          {["Incoming Call", "Greeting", "Consent", "WhatsApp", "Conversation"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {i > 0 ? <span style={{ color: "#F38C2B" }}>→</span> : null}
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
