import "./App.css";

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>Moeez Waseem</h1>
        <p>Frontend Developer | React JS</p>

        <div className="buttons">
          <a href="#contact" className="btn primary">Contact Me</a>
          <a href="#contact" className="btn secondary">Hire Me</a>
        </div>
      </header>

      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate frontend developer learning React JS.
          I love building simple, clean and responsive web applications.
        </p>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React JS</span>
          <span>Git & GitHub</span>
          <span>Flutter & Dart</span>
        </div>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <ul>
          <li>Scientific Calculator (React)</li>
          <li>Portfolio Website (React)</li>
          <li>Basic JavaScript Projects</li>
        </ul>
      </section>

      <section className="section" id="contact">
        <h2>Contact</h2>
        <p>Email: moeez@example.com</p>
        <p>GitHub: github.com/Moeez-waseem54</p>
      </section>

      <footer className="footer">
        <p>© 2026 Moeez Waseem</p>
      </footer>
    </div>
  );
}

export default App;
