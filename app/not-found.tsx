import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return <><Navigation isProject /><main id="main-content" className="sw-sheet sw-sheet--red sw-404">
    <p className="sw-label">404 · A small detour</p>
    <h1 className="sw-title">Nothing<br />here.</h1>
    <p style={{ fontSize: 19, maxWidth: "40ch" }}>That page doesn’t exist. Let’s get you back to the work.</p>
    <Link href="/#work" className="sw-btn" style={{ width: "fit-content" }}><ArrowLeft size={18} /> Back to the portfolio</Link>
  </main><Footer /></>;
}
