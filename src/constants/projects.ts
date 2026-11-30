// Non-text project data. The text (title, description, problem, solution,
// result) lives in the dictionaries: src/i18n/en.ts and src/i18n/ar.ts.
export type ProjectKey = "cafe" | "doctor";

export type ProjectMeta = {
  key: ProjectKey;
  image: string;
  liveUrl: string;
  githubUrl: string;
  tech?: string[];
};

export const projects: ProjectMeta[] = [
  {
    key: "cafe",
    image: "/Notime-app.png",
    liveUrl: "https://cafeapp.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/cafe-ordering-app",
    tech: ["React Native", "Express"],
  },
  {
    key: "doctor",
    // TODO(content): replace placeholder with a real screenshot of the Doctor Appointment app
    image: "/projects/placeholder.svg",
    liveUrl: "https://clinically.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/doctor-appointment-system",
    // tech omitted: stack not confirmed yet
  },
];
