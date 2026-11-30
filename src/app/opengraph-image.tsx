import { ImageResponse } from "next/og";

export const alt = "BSC Human + AI Live Chat and Appointment Booking";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#0c2340",
          color: "#ffffff",
          padding: "65px",
        }}
      >
        <div style={{ fontSize: 30, color: "#93c5fd" }}>
          BSC LIVE CHAT
        </div>

        <div
          style={{
            fontSize: 58,
            fontWeight: 700,
            marginTop: 25,
          }}
        >
          Human + AI Live Chat & Appointment Booking
        </div>

        <div
          style={{
            fontSize: 27,
            color: "#cbd5e1",
            marginTop: 25,
          }}
        >
          Human Live Chat | AI Responses | Lead Capture
        </div>

        <div
          style={{
            display: "flex",
            background: "#16a34a",
            color: "#ffffff",
            fontSize: 36,
            fontWeight: 700,
            padding: "15px 30px",
            borderRadius: 12,
            marginTop: 35,
            alignSelf: "flex-start",
          }}
        >
          6 Months Free
        </div>

        <div
          style={{
            fontSize: 24,
            color: "#cbd5e1",
            marginTop: 30,
          }}
        >
          www.bsctelemarketing.com
        </div>
      </div>
    ),
    { ...size }
  );
}