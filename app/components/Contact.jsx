"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 flex flex-col justify-center items-center px-4 text-center"
      style={{ backgroundColor: "var(--bg)", color: "var(--muted)" }}
    >
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="max-w-xl mb-6">
        Email me at{" "}
        <a href="mailto:celerinojose.salazar@my.jru.edu" className="text-accent underline">
          celerinojose.salazar@my.jru.edu
        </a>
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="mailto:celerinojose.salazar@my.jru.edu" className="px-6 py-2 border rounded">
          Send Email
        </a>
        <a href="https://www.facebook.com/ceejaysalazar26" target="_blank" rel="noreferrer" className="px-6 py-2 border rounded">
          Facebook
        </a>
      </div>
    </section>
  );
}

