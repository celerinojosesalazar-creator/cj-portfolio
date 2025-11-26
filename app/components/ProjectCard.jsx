"use client";

export default function ProjectCard({ title, description, image }) {
  return (
    <div
      className="p-6 rounded-xl shadow-2xl w-80 flex flex-col items-center transition-transform hover:scale-105"
      style={{ backgroundColor: "var(--card)", color: "var(--muted)" }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      )}
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-center">{description}</p>
    </div>
  );
}
