"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center px-4 text-center
                 bg-gradient-to-b from-[var(--bg)] to-[var(--card)]
                 dark:from-gray-900 dark:to-gray-800 transition-colors"
      style={{ color: "var(--muted)" }}
    >
      <h1 className="text-5xl sm:text-6xl font-bold">
        Hi! I’m <span className="text-accent">CJ</span>
      </h1>
      <p className="mt-4 max-w-xl">
        I’m a student from Jose Rizal University.
      </p>
      <img
        src="/projects/my-profile.png"
        alt="CJ profile"
        className="w-80 h-80 rounded-xl object-cover shadow-2xl mt-8"
      />
    </section>
  );
}
