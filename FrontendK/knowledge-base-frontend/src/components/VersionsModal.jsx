import React from "react";
import "./VersionsModal.css";

const VersionsModal = ({ versions = [], onClose, onRestore }) => {
  return (
    <div className="versions-modal-backdrop">
      <div className="versions-modal">
        <div className="versions-header">
          <h3>Version History</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        {versions.length === 0 ? (
          <div className="no-versions">No previous versions available.</div>
        ) : (
          <div className="versions-list">
            {versions.map((v, idx) => (
              <div key={idx} className="version-item">
                <div className="version-meta">
                  <strong>Version {versions.length - idx}</strong>
                  <span>{v.modifiedAt ? new Date(v.modifiedAt).toLocaleString() : "Unknown"}</span>
                </div>
                <h4 className="version-title">{v.title}</h4>
                <p className="version-snippet">{(v.content || "").slice(0, 300)}{(v.content || "").length > 300 ? "..." : ""}</p>
                <div className="version-actions">
                  <button className="btn-restore" onClick={() => onRestore(v)}>Restore</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VersionsModal;
