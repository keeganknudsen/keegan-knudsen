import { ImageResponse } from "next/og"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

// Hex mirrors the provisional --primary in globals.css; update both in Phase 2.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1d5aa6",
          color: "white",
          fontSize: 18,
          fontWeight: 700,
          borderRadius: 6,
        }}
      >
        KK
      </div>
    ),
    size
  )
}
