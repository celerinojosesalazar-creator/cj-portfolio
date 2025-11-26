"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 flex flex-col justify-center items-center px-4 text-center bg-gradient-to-b from-[var(--bg)] to-[var(--card)] dark:from-gray-900 dark:to-gray-800 transition-colors"
      style={{ color: "var(--muted)" }}
    >
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <p className="max-w-xl mb-6">
        You can reach me through my social media platforms:
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="https://www.facebook.com/ceejaysalazar26"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2 border rounded hover:bg-accent hover:text-white transition-colors"
        >
          Facebook
        </a>
        <a
          href="https://www.instagram.com/siege0826"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2 border rounded hover:bg-accent hover:text-white transition-colors"
        >
          Instagram
        </a>
      </div>
    </section>
  );
}
