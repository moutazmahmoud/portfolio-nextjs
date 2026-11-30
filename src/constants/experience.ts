// Newest first. Text (role, company, date, description) lives in the dictionaries.
export type ExperienceKey = "unlocal" | "swyftbooking" | "upwork";

export const experiences: { key: ExperienceKey; icon: string }[] = [
  { key: "unlocal", icon: "/unlocal.svg" },
  { key: "swyftbooking", icon: "/swyftbooking.svg" },
  { key: "upwork", icon: "/upwork.svg" },
];
