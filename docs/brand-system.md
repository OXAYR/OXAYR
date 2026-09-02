# Uzair portfolio identity

The portfolio uses warm ivory, charcoal, and orange, with an editorial layout and a custom 3D ribbon. The homepage prioritizes measurable outcomes, selected work, personal context, experience, skills, recommendations, and direct contact.

## Design tokens

- Page background: `#f6f5ef`
- Main text: `#24251f`
- Brand accent: `#e6532b`
- Contact background: `#ed6944`
- Dark section: `#272c25`
- Interface font: self-hosted Inter
- Editorial accent: Georgia italic

Shared styles and responsive breakpoints live in `app/globals.css`. The refined hero, portrait, featured work, outcomes, and interaction styles live in `app/portfolio-polish.css`. The desktop content width is capped at 1320px; mobile navigation starts at 760px.

## Updating the portfolio

- Professional details and social links: `lib/constants.ts`.
- Résumé-backed positioning, education, languages, portrait path, and career outcomes: `content/profile.ts`.
- Case-study content: `content/projects.ts`.
- Project summaries, colors, and display numbers: `content/project-presentation.ts`.
- The NHS Dashboard leads the work section, followed by Hijaz World and Prestige Transport. The remaining three projects appear in a compact archive. Selection lives in `sections/projects.tsx`.
- The covers in `components/project-preview.tsx` are explicitly labeled illustrative interface concepts, not screenshots of delivered products. Replace these with approved project screenshots when available.
- Career history: `content/experience.ts`.
- Recommendations: `content/testimonials.ts`. Each excerpt is a verbatim passage from the full recommendation. The carousel is manually controlled and each full recommendation is expandable.
- Résumé: `public/resume/muhammad-uzair-resume.pdf`, an unchanged copy of the supplied full-stack résumé.
- Portrait: `public/images/uzair-portrait.png`, the original embedded portrait extracted from that résumé. The photo is styled in CSS, not regenerated.

The supplied résumé lists Government College University, Lahore (2020–2024), Full Stack Developer at Seven Eight Six Media Group, and junior backend contributions at Folium AI. Keep the site consistent with these distinctions. The PDF has stale duplicated text beneath its visible layout; its original bytes are preserved, but a future résumé revision should rebuild a clean text layer for automated parsing.

## 3D and accessibility

`components/sculpture.tsx` loads `animations/brand-sculpture.tsx` only in the browser after entering the viewport. The custom closed ribbon mesh in `lib/sculpture-geometry.ts` has an elliptical cross-section and smooth seam normals. Satin copper, liquid chrome, and wireframe finishes use HTML material buttons. Desktop visitors can drag to rotate; touch devices retain ordinary page scrolling.

Lighting is procedural and needs no external HDR assets. The scene uses a capped pixel ratio, pauses outside the viewport or in a hidden tab, honors reduced motion, and has a CSS fallback for loading, unavailable WebGL, or a lost WebGL context. Essential content renders on the server independently of the scene.

`components/depth-surface.tsx` adds a small pointer tilt to project covers and the portrait on devices with a fine pointer. `components/page-motion.tsx` reveals sections without hiding content before JavaScript loads. A CSS scroll timeline draws a slim reading-progress line where supported. These enhancements respect reduced motion.

Navigation supports keyboard use and Escape dismissal. Experience details use native HTML disclosure controls. Contact uses direct email and LinkedIn links; the email copy button includes success and failure feedback. The previous placeholder contact action is not used by the new site.

## Development and checks

- Preview: `npm run dev`
- Type checking: `npx tsc --noEmit`
- Production build: `npm run build -- --webpack`
- Normal production start after building: `npm start`

Before publishing, review the homepage and a case study at desktop and mobile widths, switch the three sculpture materials, drag the sculpture, check its pause control, open the mobile menu and experience rows, cycle and expand recommendations, and download the résumé. Social artwork is generated at `/opengraph-image`.
