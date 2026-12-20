import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Sparkles size={24} />
        <span>AI Tools Hub</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#tools">Explore Tools</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}
