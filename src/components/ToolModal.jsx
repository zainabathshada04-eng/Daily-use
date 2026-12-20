export default function ToolModal({ tool, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose}>✕</button>

        <h2>{tool.name}</h2>

        <p>{tool.category}</p>

        <p>{tool.description}</p>

        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Website
        </a>
      </div>
    </div>
  );
}
