"use client";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 flex flex-col items-center text-center bg-gradient-to-b from-[var(--bg)] to-[var(--card)] dark:from-gray-900 dark:to-gray-800 transition-colors"
      style={{ color: "var(--muted)" }}
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-10 tracking-wide">
        About Me
      </h2>
      <div className="max-w-3xl flex flex-col gap-8">
        <p className="text-lg sm:text-xl leading-relaxed">
          I’m CJ, a student from JRU and the youngest of 5 siblings. I focus on building clean, functional, and engaging web interfaces. Experienced with HTML, CSS, JavaScript, React, Next.js, and Tailwind. I enjoy using tools like VS Code, Git, GitHub, and Figma.
        </p>
        <div className="bg-[var(--card)] dark:bg-gray-800 rounded-2xl p-8 shadow-2xl text-left">
          <h3 className="text-2xl font-semibold mb-4 text-center">Hobbies</h3>
          <ul className="list-disc list-inside space-y-2 text-lg sm:text-xl">
            <li>Sports</li>
            <li>Spending time with family</li>
            <li>Gaming</li>
            <li>Cooking</li>
            <li>Watching TV series / movies</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
