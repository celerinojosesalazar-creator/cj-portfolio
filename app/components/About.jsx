"use client";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 flex flex-col items-center text-center bg-gradient-to-b from-[var(--bg)] to-[var(--card)] dark:from-gray-900 dark:to-gray-800 transition-colors"
    >
      <h2 className="text-4xl font-bold mb-10">About Me</h2>
      <div className="max-w-3xl space-y-8">
        <p className="text-lg leading-relaxed">
          I’m CJ, a student from JRU and the youngest of 5 siblings. I build
          clean, functional web interfaces. Experienced with HTML, CSS,
          JavaScript, React, Next.js, and Tailwind. Tools I use: VS Code,
          Git, GitHub, and Figma.
        </p>
        <div className="bg-card dark:bg-gray-800 rounded-xl p-6 shadow-xl text-left">
          <h3 className="text-2xl font-semibold mb-4 text-center">Hobbies</h3>
          <ul className="list-disc list-inside space-y-2">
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
