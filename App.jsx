import { useMemo, useState } from "react";
import { Search, Moon, Sun, Sparkles } from "lucide-react";

import { tools } from "./data/tools.js";
import Navbar from "./components/Navbar.jsx";
import ToolCard from "./components/ToolCard.jsx";
import ToolModal from "./components/ToolModal.jsx";

export default function App() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [selectedTool, setSelectedTool] = useState(null);
    const [dark, setDark] = useState(false);

    const categories = [
        "All",
        ...new Set(tools.map(tool => tool.category))
    ];

    const filteredTools = useMemo(() => {
        return tools.filter(tool => {
            const matchesSearch = (
                tool.name + " " +
                tool.description + " " +
                tool.category
            ).toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || tool.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [search, category]);

    function goHome() {
        setSelectedTool(null);
        setSearch("");
        setCategory("All");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <div className={dark ? "app dark" : "app"}>

            <Navbar onHome={goHome} />

            <button
                className="theme-toggle"
                onClick={() => setDark(!dark)}
                aria-label="Toggle theme"
            >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <header className="hero">

                <span className="hero-badge">
                    <Sparkles size={15} />
                    FREE ONLINE TOOLS FOR EVERYONE
                </span>

                <h1>
                    Make everyday tasks
                    <br />
                    <span>simple and easy.</span>
                </h1>

                <p>
                    Discover free, simple and useful online tools.
                    Everything you need, all in one place.
                </p>

                <a href="#tools" className="main-btn">
                    Explore All Tools →
                </a>

                <div className="hero-stats">
                    <div>
                        <strong>10+</strong>
                        <span>Useful tools</span>
                    </div>

                    <div>
                        <strong>Free</strong>
                        <span>To use</span>
                    </div>

                    <div>
                        <strong>24/7</strong>
                        <span>Available online</span>
                    </div>
                </div>

            </header>

            <main id="tools" className="tools-section">

                <div className="section-heading">

                    <div>
                        <span className="section-label">
                            OUR COLLECTION
                        </span>

                        <h2>Explore Useful Tools</h2>

                        <p>
                            Choose a tool and get things done in seconds.
                        </p>
                    </div>

                    <span className="count">
                        {filteredTools.length} Tools
                    </span>

                </div>

                <div className="search-wrapper">

                    <Search size={20} />

                    <input
                        type="search"
                        placeholder="Search calculators, converters, tools..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

                <div className="category-list">

                    {categories.map(item => (
                        <button
                            key={item}
                            className={
                                category === item
                                    ? "category active"
                                    : "category"
                            }
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}

                </div>

                <div className="tool-grid">

                    {filteredTools.map(tool => (
                        <ToolCard
                            key={tool.id}
                            tool={tool}
                            onOpen={setSelectedTool}
                        />
                    ))}

                </div>

                {filteredTools.length === 0 && (

                    <div className="empty-state">
                        <span>🔎</span>

                        <h3>No tools found</h3>

                        <p>
                            Try searching with another keyword.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setCategory("All");
                            }}
                        >
                            Clear search
                        </button>
                    </div>

                )}

            </main>

            <section className="about-section" id="about">

                <span className="section-label">
                    ABOUT US
                </span>

                <h2>Useful tools. Simple solutions.</h2>

                <p>
                    DailyUseful is a collection of simple online
                    utilities designed to help people with everyday
                    tasks. Our goal is to make useful digital tools
                    easy for everyone to access.
                </p>

            </section>

            <footer className="footer">

                <div className="footer-brand">
                    <Sparkles size={20} />
                    DailyUseful
                </div>

                <p>Making everyday tasks simpler.</p>

                <div className="footer-links">
                    <a href="#tools">Tools</a>
                    <a href="#about">About</a>
                </div>

                <small>
                    © {new Date().getFullYear()} DailyUseful.
                    All rights reserved.
                </small>

            </footer>

            {selectedTool && (
                <ToolModal
                    tool={selectedTool}
                    onClose={() => setSelectedTool(null)}
                />
            )}

        </div>
    );
}
