// app/api/projects/route.ts

import { Project } from "@/types/project";
import { NextResponse } from "next/server";

export function GET() {
  const projects: Project[] = [
    { 
      id: 1,
      title: "Project 1",
      description: "Description of project 1",
      image: "/images/project1.png",
      liveUrl: "https://example.com/live1",
      githubUrl: "https://github.com/example/project1",
    },
    {
      id: 2,
      title: "Project 2",
      description: "Description of project 2",
      image: "/images/project2.png",
      liveUrl: "https://example.com/live2",
      githubUrl: "https://github.com/example/project2",
    },
    {
      id: 3,
      title: "Project 3",
      description: "Description of project 3",
      image: "/images/project3.png",
      liveUrl: "https://example.com/live3",
      githubUrl: "https://github.com/example/project3",
    },
  ];

  return NextResponse.json(projects);
}
