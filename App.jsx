import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Redirect from "./Redirect.jsx";

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">🔗 Link Shrinker</span>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About us</NavLink>
        </div>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/s/:code" element={<Redirect />} />
        </Routes>
      </main>
    </div>
  );
}
