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
      tool.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar />

      <header className="hero">
        <Sparkles size={32} />
        <h1>Discover AI Tools</h1>
        <p>Find the perfect AI tools to make your work easier.</p>

        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search AI tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun /> : <Moon />}
        </button>
      </header>

      <main className="tools-grid">
        {filteredTools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            onClick={() => setSelectedTool(tool)}
          />
        ))}
      </main>

      {selectedTool && (
        <ToolModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
        />
      )}
    </div>
  );
}
