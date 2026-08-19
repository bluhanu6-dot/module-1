import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Profile
          name="Blen"
          role="Frontend Developer"
          description="I create modern, responsive and user-friendly websites."
        />

        <About />

        <Skills
          skills={["HTML", "CSS", "JavaScript", "React"]}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;