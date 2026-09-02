import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return <><Navigation isProject /><main id="main-content" className="shell not-found"><span className="eyebrow">404 / A SMALL DETOUR</span><h1>Nothing here.<br /><span className="serif-word">Plenty to explore.</span></h1><p>That page doesn’t exist. Let’s get you back to the work.</p><Link href="/#work" className="button button-dark"><ArrowLeft size={16} /> Back to my portfolio</Link></main><Footer /></>;
}
