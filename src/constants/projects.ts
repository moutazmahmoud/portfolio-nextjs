// Non-text project data. The text (title, description, problem, solution,
// result) lives in the dictionaries: src/i18n/en.ts and src/i18n/ar.ts.
export type ProjectKey = "accounting" | "realestate" | "cafe" | "doctor";

export type ProjectMeta = {
  key: ProjectKey;
  /** "concept" projects are labelled as concept case studies (no real client). */
  kind: "real" | "concept";
  /** Featured projects get a large before/after card; the rest are listed compactly. */
  featured?: boolean;
  /** Real screenshot; projects without one show an illustration instead. */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  tech?: string[];
};

export const projects: ProjectMeta[] = [
  {
    key: "accounting",
    kind: "real",
    featured: true,
    // TODO(content): real screenshots of the accounting system, plus live/code links if public
  },
  {
    key: "realestate",
    kind: "concept",
    featured: true,
  },
  {
    key: "cafe",
    kind: "real",
    image: "/Notime-app.png",
    liveUrl: "https://cafeapp.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/cafe-ordering-app",
    tech: ["React Native", "Express"],
  },
  {
    key: "doctor",
    kind: "real",
    // TODO(content): real screenshot of the Doctor Appointment app
    liveUrl: "https://clinically.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/doctor-appointment-system",
  },
];
