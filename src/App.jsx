import { Aurora, Preloader } from "./components/Backdrop.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import { About, Skills, Experience, Projects, Education, Certifications, Testimonials } from "./components/Sections.jsx";
import Contact from "./components/Contact.jsx";
import { profile } from "./data.js";

export default function App() {
  return (
    <>
      <Preloader />
      <Aurora />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-mute">
        © {new Date().getFullYear()} {profile.name}. Designed and built with React & Tailwind CSS.
      </footer>
    </>
  );
}
