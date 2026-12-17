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
          alignItems: "center",
          width: "100%",
          height: "100%",
          background: "#0c2340",
          color: "#ffffff",
          borderTop: "10px solid #4f46e5",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: "#93c5fd",
          }}
        >
          BSC LIVE CHAT
        </div>

        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            marginTop: 25,
          }}
        >
          Human + AI Live Chat
        </div>

        <div
          style={{
            fontSize: 46,
            fontWeight: 700,
            marginTop: 8,
          }}
        >
          Appointment Booking
        </div>

        <div
          style={{
            fontSize: 27,
            color: "#cbd5e1",
            marginTop: 25,
          }}
        >
          Human Chat | AI Responses
        </div>

        <div
          style={{
            fontSize: 27,
            color: "#cbd5e1",
            marginTop: 5,
          }}
        >
          Lead Capture
        </div>

        <div
          style={{
            display: "flex",
            background: "#16a34a",
            color: "#ffffff",
            fontSize: 38,
            fontWeight: 700,
            padding: "15px 35px",
            borderRadius: 12,
            marginTop: 30,
          }}
        >
          2 Months Free
        </div>

        <div
          style={{
            fontSize: 26,
            color: "#cbd5e1",
            marginTop: 25,
          }}
        >
          www.bsctelemarketing.com
        </div>
      </div>
    ),
    { ...size }
  );
}
