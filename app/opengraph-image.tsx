import { ImageResponse } from "next/og";
import { siteUrl } from "@/lib/site";

export const alt =
  "João Batista Júnior — Desenvolvedor de software com foco em front-end";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#080808",
        color: "#F0F3F9",
        padding: "72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#78CC90",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: 2,
        }}
      >
        JOÃO BATISTA JÚNIOR / PORTFÓLIO
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 600 }}>
          Desenvolvedor de software
        </div>
        <div style={{ display: "flex", color: "#A0A0A0", fontSize: 32 }}>
          React · Next.js · TypeScript
        </div>
        <div style={{ display: "flex", color: "#709BFE", fontSize: 24 }}>
          Foco em front-end · projetos próprios · trabalho profissional
        </div>
      </div>
      <div style={{ display: "flex", color: "#808080", fontSize: 22 }}>
        {siteUrl.replace(/^https?:\/\//, "")}
      </div>
    </div>,
    size,
  );
}
