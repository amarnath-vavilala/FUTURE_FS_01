import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <header>
        <h1>Hi, I'm Shanmukha Gowri Amarnath</h1>
        <p>Full Stack Developer | Portfolio</p>
      </header>

      <main>
        <section id="projects">
          <h2>Projects</h2>
          <p>Showcase of my work will go here.</p>
        </section>

        <section id="about">
          <h2>About Me</h2>
          <p>Brief intro about your background, skills, and goals.</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Email: amarnathvavilala71@gmail.com</p>
        </section>
      </main>

      <footer>
        <p>© 2026 Shanmukha. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
