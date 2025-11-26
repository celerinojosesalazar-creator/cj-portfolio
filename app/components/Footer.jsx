"use client";

export default function Footer() {
  return (
    <footer className="py-8 bg-card dark:bg-gray-800 text-muted transition-colors">
      <div className="max-w-7xl mx-auto flex justify-center space-x-6">
        <a href="https://github.com/celerinojosesalazar-creator" target="_blank" rel="noreferrer" className="hover:text-accent transition">GitHub</a>
      </div>
      <p className="text-center mt-4 text-sm">&copy; {new Date().getFullYear()} CJ. All rights reserved.</p>
    </footer>
  );
}
