import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1F3A2B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="180"
          height="180"
          viewBox="0 0 32 32"
        >
          <path
            d="M8 20.5c2.5-5 5-7.5 8-7.5s5.5 2.5 8 7.5"
            stroke="#F6EDDD"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="16" cy="10.5" r="1.4" fill="#F6EDDD" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
