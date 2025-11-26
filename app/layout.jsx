import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const metadata = {
  title: "CJ Portfolio",
  description: "CJ's portfolio website built with Next.js and Tailwind CSS",
  icons: "/favicon.ico",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen transition-colors font-inter">
        <ThemeProvider>
          <Navbar />
          <main className="pt-20">
            <Hero />
            <About />
            <Projects />
            <Contact />
            <Footer />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
