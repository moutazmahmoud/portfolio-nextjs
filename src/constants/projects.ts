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
    // DRAFT(content): written by Claude, review
    problem:
      "At busy times customers queue to order, and staff juggle custom drink requests at the counter.",
    // DRAFT(content): written by Claude, review
    solution:
      "A mobile app where customers browse the menu, customize their drink and send the order ahead, then pick it up at the kiosk.",
    // DRAFT(content): written by Claude, review
    result:
      "Customers can order ahead without waiting in line, and staff get clear, structured orders.",
    tech: ["React Native", "Express"],
  },
  {
    id: 2,
    title: "Doctor Appointment System",
    description:
      "A full-stack booking platform where patients can schedule, reschedule, or cancel doctor appointments, with a secure admin dashboard and role-based access.",
    // TODO(content): replace placeholder with a real screenshot of the Doctor Appointment app
    image: "/projects/placeholder.svg",
    liveUrl: "https://clinically.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/doctor-appointment-system",
    // DRAFT(content): written by Claude, review
    problem:
      "Booking a doctor usually means phone calls during opening hours, and clinics track appointments by hand.",
    // DRAFT(content): written by Claude, review
    solution:
      "Patients schedule, reschedule or cancel appointments online, and staff manage everything from a secure admin dashboard with role-based access.",
    // DRAFT(content): written by Claude, review
    result:
      "Patients book at any time without calling, and clinic staff see the whole schedule in one place.",
    // tech omitted: stack not confirmed yet
  },
];
