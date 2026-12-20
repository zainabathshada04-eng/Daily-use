export default function ToolCard({ tool, onClick }) {
  return (
    <div className="tool-card" onClick={onClick}>
      <h2>{tool.name}</h2>

      <span className="category">
        {tool.category}
      </span>

      <p>{tool.description}</p>

      <button>Explore Tool</button>
    </div>
  );
}
