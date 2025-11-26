"use client";

import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Cinema Booking App",
    description: "A web app to book movie tickets, built with React and Tailwind.",
    image: "/projects/project1.png",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio showcasing projects and skills.",
    image: "/projects/project2.png",
  },
  {
    title: "To-do List",
    description: "Simple To-do list project.",
    image: "/projects/project3.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 flex flex-col justify-center items-center px-4 text-center bg-gradient-to-b from-[var(--bg)] to-[var(--card)] dark:from-gray-900 dark:to-gray-800 transition-colors"
      style={{ color: "var(--muted)" }}
    >
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <ProjectCard
            key={idx}
            title={project.title}
            description={project.description}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}
