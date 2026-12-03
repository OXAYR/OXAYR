export type Station = "overview" | "work" | "about" | "skills" | "experience" | "contact";
type Vec = [number, number, number];

/** Camera position and look-at target for each place in the room. */
export const STATIONS: Record<Station, { pos: Vec; target: Vec; label: string }> = {
  overview: { pos: [11.6, 8.2, 11.8], target: [-0.2, 1.4, -0.6], label: "Room" },
  work: { pos: [0.7, 1.98, -1.55], target: [0.7, 1.98, -3.6], label: "Work" },
  about: { pos: [2.4, 2.45, 1.05], target: [2.95, 2.45, -4], label: "About" },
  skills: { pos: [2.7, 1.7, -0.4], target: [-3.8, 1.35, -0.4], label: "Skills" },
  experience: { pos: [0.3, 2.2, -2.5], target: [-3.95, 2.2, -2.5], label: "Experience" },
  contact: { pos: [-2.3, 2.4, 0.45], target: [-2.3, 2.75, -6], label: "Contact" },
};

export const ORDER: Station[] = ["work", "about", "skills", "experience", "contact"];
