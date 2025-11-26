"use client";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function RootLayout() {
  return (
    <html lang="en">
      <body className="min-h-screen transition-colors">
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


