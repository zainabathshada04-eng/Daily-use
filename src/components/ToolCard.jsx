import { ArrowRight, Sparkles } from "lucide-react";

export default function ToolCard({ tool, onClick }) {
  return (
    <div className="tool-card">
      <div className="tool-icon">
        <Sparkles size={25} />
      </div>

      <span className="tool-category">
        {tool.category}
      </span>

      <h3>{tool.name}</h3>

      <p>{tool.description}</p>

      <button
        type="button"
        className="card-link"
        onClick={onClick}
      >
        Explore Tool <ArrowRight size={16} />
      </button>
    </div>
  );
}