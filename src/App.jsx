import { useMemo, useState } from "react";
import { Search, Moon, Sun, Sparkles, X, ExternalLink } from "lucide-react";

import { tools } from "./data/tools.js";
import Navbar from "./components/Navbar.jsx";
import ToolCard from "./components/ToolCard.jsx";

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
        <h2>Explore Our Tools</h2>
        <p>Find the right tool for your everyday needs.</p>

        <div className="tools-grid">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onClick={() => setSelectedTool(tool)}
              />
            ))
          ) : (
            <p>No tools found.</p>
          )}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>About DailyUseful</h2>
        <p>
          DailyUseful brings helpful online tools together
          in one place. Our goal is to make everyday tasks
          simple and convenient.
        </p>
      </section>

      <footer className="footer">
        <h2>DailyUseful</h2>
        <p>Free tools for everyone.</p>
        <small>© 2026 DailyUseful. All rights reserved.</small>
      </footer>

      {selectedTool && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedTool(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedTool(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="tool-icon">
              <Sparkles size={28} />
            </div>

            <h2>{selectedTool.name}</h2>
            <p className="category">{selectedTool.category}</p>
            <p>{selectedTool.description}</p>

            <a
              className="visit-button"
              href={selectedTool.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}