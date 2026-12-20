import { X, ExternalLink, Sparkles } from "lucide-react";

export default function ToolModal({ tool, onClose }) {
  if (!tool) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="tool-icon">
          <Sparkles size={28} />
        </div>

        <h2>{tool.name}</h2>

        <p className="category">{tool.category}</p>

        <p>{tool.description}</p>

        <a
          className="visit-button"
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Website <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}