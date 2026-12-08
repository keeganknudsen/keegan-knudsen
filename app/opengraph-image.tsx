import { ImageResponse } from "next/og"

export const alt = "Keegan Knudsen: full-stack engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Hex mirrors the provisional --primary in globals.css; update both in Phase 2.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "white",
          color: "#171717",
          borderLeft: "24px solid #1d5aa6",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>Keegan Knudsen</div>
        <div style={{ fontSize: 40, marginTop: 24, maxWidth: 900 }}>
          Full-stack engineer. I build software and work directly with the people who use it.
        </div>
      </div>
    ),
    size
  )
}
