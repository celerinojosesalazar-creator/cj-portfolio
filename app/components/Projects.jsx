"use client";

import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Cinema Website",
    description: "A modern portfolio using React and Tailwind.",
    image: "/projects/project1.png",
  },
  {
    title: "Website Portfolio",
    description: "A simple website portfolio of mine.",
    image: "/projects/project2.png",
  },
  {
    title: "To-do App",
    description: "A simple Todo app.",
    image: "/projects/project3.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 flex flex-col items-center text-center bg-gradient-to-b from-[var(--card)] to-[var(--bg)] dark:from-gray-800 dark:to-gray-900 transition-colors"
    >
      <h2 className="text-4xl font-bold mb-12">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            description={p.description}
            image={p.image}
          />
        ))}
      </div>
    </section>
  );
}
