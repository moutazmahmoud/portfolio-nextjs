import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Café Ordering App",
    description:
      "A mobile-friendly café ordering system built with React Native and Express. Users can browse drinks, customize orders, and pick them up at the kiosk.",
    image: "/Notime-app.png",
    liveUrl: "https://cafeapp.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/cafe-ordering-app",
  },
  {
    id: 2,
    title: "Doctor Appointment System",
    description:
      "A full-stack booking platform where patients can schedule, reschedule, or cancel doctor appointments, with a secure admin dashboard and role-based access.",
    // TODO: replace placeholder with a real screenshot of the Doctor Appointment app
    image: "/projects/placeholder.svg",
    liveUrl: "https://clinically.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/doctor-appointment-system",
  },
];
