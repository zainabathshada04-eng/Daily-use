import { useMemo, useState } from "react";
import { Search, Moon, Sun, Sparkles } from "lucide-react";

import { tools } from "./data/tools.js";
import Navbar from "./components/Navbar.jsx";
import ToolCard from "./components/ToolCard.jsx";
import ToolModal from "./components/ToolModal.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) =>
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />

      <header className="hero" id="home">
        <Sparkles size={32} />

        <h1>
          All Your Useful Tools
          <br />
          <span>In One Place</span>
        </h1>

        <p>
          Discover free online tools to make your daily work
          easier, faster and smarter.
        </p>

        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search your favourite tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <section className="tools-section" id="tools">