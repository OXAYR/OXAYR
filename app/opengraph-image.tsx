import { ImageResponse } from "next/og";

export const alt = "Uzair Maqsood, full-stack engineer in Lahore: Next.js, Vue, Django, Rails and AI products. Open to remote roles.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share card in the site's night palette: name, role, stack, and the moon from the room's window.
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "56px 64px", background: "radial-gradient(120% 90% at 70% 30%, #18203a 0%, #07090f 70%)", color: "#ece5d8", position: "relative" }}>
      <div style={{ position: "absolute", right: -120, top: 60, width: 520, height: 520, borderRadius: 9999, background: "radial-gradient(circle at 68% 38%, #f6f0e2 0%, #d8d0bd 30%, #9b937f 62%, #4a463e 100%)", boxShadow: "inset 120px -30px 120px 30px #07090f" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -2 }}>uzair<span style={{ color: "#e07a4f" }}>.</span></span>
        <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, letterSpacing: 3, color: "#8e94a6" }}><span style={{ width: 10, height: 10, borderRadius: 10, background: "#6ee7a0" }} />OPEN TO REMOTE ROLES</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 90, fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
        <span>Uzair Maqsood</span>
        <span style={{ color: "#8e94a6", fontWeight: 300 }}>Full-stack engineer.</span>
      </div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "#b9b4aa" }}>Next.js · Vue · Django · Rails · AI products</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", paddingTop: 22, borderTop: "1px solid #ece5d82a", fontSize: 18, color: "#8e94a6" }}>
        <span>Lahore, Pakistan · UTC+5</span><span>oxayr.vercel.app</span>
      </div>
    </div>,
    { ...size },
  );
}
