import { ImageResponse } from "next/og";

export const alt = "letsgocode.pl: proste strony dla lokalnych firm";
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
          padding: "72px 80px",
          background: "#F3EFE6",
          color: "#1C2420",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          lets<span style={{ color: "#1F5A45" }}>.</span>go<span style={{ color: "#1F5A45" }}>.</span>code
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
          Proste strony dla lokalnych firm
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "3px dashed #CFC7B6",
            paddingTop: 28,
            fontSize: 34,
            color: "#4A534E",
          }}
        >
          Landing page, wizytówka, sklep. Od 500 do 3000 zł.
        </div>
      </div>
    ),
    size,
  );
}
