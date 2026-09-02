import { ImageResponse } from "next/og";

export const alt = "Uzair Maqsood — Thoughtful interfaces. Solid engineering. Software engineer, open to remote opportunities.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "46px 60px", background: "#f6f5ef", color: "#272c25", position: "relative" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #d7dccb", paddingBottom: 25 }}><span style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: -2 }}>uzair<span style={{ color: "#e6532b" }}>.</span></span><span style={{ color: "#758066", fontSize: 13, letterSpacing: 2 }}>SOFTWARE ENGINEER / OPEN TO REMOTE</span></div>
    <div style={{ display: "flex", flexDirection: "column", marginTop: 52, fontSize: 78, lineHeight: 1.06, letterSpacing: -5 }}><span>Thoughtful</span><span>interfaces.</span><span style={{ color: "#7c896b" }}>Solid engineering.</span></div>
    <div style={{ position: "absolute", display: "flex", right: 48, top: 190, width: 300, height: 300, border: "1px solid #dcdfd0", borderRadius: "50%", alignItems: "center", justifyContent: "center" }}><div style={{ position: "absolute", width: 244, height: 157, border: "38px solid #e85f2d", borderRadius: "50%", transform: "rotate(-35deg)" }} /><div style={{ position: "absolute", width: 244, height: 157, border: "38px solid #f77a43", borderRadius: "50%", transform: "rotate(85deg)" }} /><div style={{ position: "absolute", width: 244, height: 157, border: "38px solid #d94b20", borderRadius: "50%", transform: "rotate(25deg)" }} /></div>
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", borderTop: "1px solid #d7dccb", paddingTop: 22, fontSize: 13, color: "#768367" }}><span>Muhammad Uzair Maqsood · Lahore, Pakistan</span><span>oxayr.vercel.app</span></div>
  </div>, { ...size });
}
