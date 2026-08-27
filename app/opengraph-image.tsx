import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#141210",
          color: "#F3EEE6",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 16,
            letterSpacing: "0.12em",
            color: "#7A7268",
            textTransform: "uppercase",
          }}
        >
          {site.hero.kicker}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#B4AAA0",
              marginTop: 20,
            }}
          >
            {site.jobTitle}
          </div>
        </div>
        <div style={{ display: "flex", color: "#C9A27C", fontSize: 22 }}>
          {site.location.label}
        </div>
      </div>
    ),
    { ...size },
  );
}
