export interface Testimonial {
  id: string;
  author: string;
  role: string;
  relationship: string;
  date: string;
  quote: string;
  excerpt: string;
  linkedinUrl?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "faisal-hussain",
    author: "Faisal Hussain",
    role: "Solutions Architect",
    relationship: "Managed Uzair directly",
    date: "December 2025",
    excerpt: "During his time working with me, he consistently delivered clean, efficient, and well-structured code for our critical projects.",
    quote:
      "I wholeheartedly recommend Uzair Maqsood, who worked under my supervision as a Frontend Developer. Uzair is a highly skilled and dedicated developer. During his time working with me, he consistently delivered clean, efficient, and well-structured code for our critical projects. What truly sets Uzair apart is his exceptional commitment to learning and self-improvement... Any organization would be lucky to have his dedication and technical abilities.",
  },
  {
    id: "zaid-farooq",
    author: "Zaid Farooq",
    role: "Business Analyst & Project Manager",
    relationship: "Worked on the same team",
    date: "September 2025",
    excerpt: "Uzair is someone who has a solution provider mindset. He identifies the problems and evolves around all possible solutions.",
    quote:
      "My work experience working with Uzair has been very good. Uzair is someone who has a solution provider mindset. He identifies the problems and evolves around all possible solutions. As a person he is very easy going and a humble person. I would certainly recommend Uzair to any recruiter out there as he is a gem of an asset.",
  },
  {
    id: "babrak-sohail",
    author: "Babrak Sohail",
    role: "Mobile Software Engineer",
    relationship: "Worked on the same team",
    date: "May 2025",
    excerpt: "I highly recommend Uzair Maqsood to any team looking for a skilled and dependable developer.",
    quote:
      "I had the pleasure of working with Uzair Maqsood on a React Native project where we collaborated closely on building and optimizing several complex features. From the start, he demonstrated good technical skills, a good understanding of React Native, and an exceptional ability to troubleshoot and implement scalable solutions. I highly recommend Uzair Maqsood to any team looking for a skilled and dependable developer.",
  },
  {
    id: "zaim-bin-jawaid",
    author: "Zaim Bin Jawaid",
    role: "Senior Frontend Developer",
    relationship: "Senior to Uzair",
    date: "May 2025",
    excerpt: "Proficient in React.js, Next.js, and Vue.js, Uzair played a key role in delivering responsive, scalable, and user-friendly interfaces across multiple projects.",
    quote:
      "I've had the pleasure of working with Uzair Maqsood for over a year, and during that time he consistently impressed me with his dedication, quick learning, and strong frontend skills. Proficient in React.js, Next.js, and Vue.js, Uzair played a key role in delivering responsive, scalable, and user-friendly interfaces across multiple projects. A great asset to any frontend development team!",
  },
];
