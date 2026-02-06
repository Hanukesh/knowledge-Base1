import { useEffect, useState } from "react";
import API from "../api/articleApi";
import "./AdminPanel.css";
import VersionsModal from "./VersionsModal";

const AdminPanel = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const loadArticles = async () => {
    try {
      const res = await API.get("/all");
      setArticles(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error loading articles:", error);
      setLoading(false);
    }
  };

  const [showVersions, setShowVersions] = useState(false);
  const [currentVersions, setCurrentVersions] = useState([]);
  const [currentArticleId, setCurrentArticleId] = useState(null);

  const openVersions = async (id) => {
    try {
      const res = await API.get(`/${id}`);
      const article = res.data;
      setCurrentVersions(article.versions || []);
      setCurrentArticleId(id);
      setShowVersions(true);
    } catch (err) {
      console.error("Failed to load versions", err);
    }
  };

  const restoreVersion = async (version) => {
    try {
      // send PUT to update title/content (and keep status)
      await API.put(`/${currentArticleId}`, {
        title: version.title,
        content: version.content,
        status: version.status || "draft",
        createdBy: version.createdBy,
        role: version.role,
        tags: version.tags
      });
      setShowVersions(false);
      loadArticles();
    } catch (err) {
      console.error("Failed to restore version", err);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await API.patch(`/toggle-status/${id}`);
      loadArticles();
    } catch (error) {
      console.error("Error toggling status:", error);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const filteredArticles =
    filter === "all"
      ? articles
      : articles.filter((a) => a.status === filter);

  const getStatusClass = (status) => {
    return `status-${status}`;
  };

  return (
    <div className="admin-panel-container">
      <h2>⚙️ Admin Panel</h2>

      <div className="admin-controls">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({articles.length})
        </button>
        <button
          className={`filter-btn ${filter === "published" ? "active" : ""}`}
          onClick={() => setFilter("published")}
        >
          Published ({articles.filter((a) => a.status === "published").length})
        </button>
        <button
          className={`filter-btn ${filter === "draft" ? "active" : ""}`}
          onClick={() => setFilter("draft")}
        >
          Draft ({articles.filter((a) => a.status === "draft").length})
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
          Loading articles...
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="no-articles-message">
          No {filter !== "all" ? filter : ""} articles found.
        </div>
      ) : (
        <div className="articles-list">
          {filteredArticles.map((article) => (
            <div key={article._id} className="admin-article-card">
              <h3>{article.title}</h3>
              <span className={`article-status ${getStatusClass(article.status)}`}>
                {article.status}
              </span>

              <div className="article-info">
                <p>
                  <strong>Author:</strong> {article.createdBy}
                </p>
                <p>
                  <strong>Role:</strong> {article.role}
                </p>
                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(article.createdAt).toLocaleDateString()}
                </p>
                {article.tags && article.tags.length > 0 && (
                  <p>
                    <strong>Tags:</strong> {article.tags.join(", ")}
                  </p>
                )}
              </div>

              <div className="admin-actions">
                <button
                  className={
                    article.status === "published" ? "action-btn btn-unpublish" : "action-btn btn-publish"
                  }
                  onClick={() => toggleStatus(article._id, article.status)}
                >
                  {article.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <button
                  className="action-btn btn-edit"
                  onClick={() => openVersions(article._id)}
                >
                  Versions
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {showVersions && (
        <VersionsModal
          versions={currentVersions}
          onClose={() => setShowVersions(false)}
          onRestore={restoreVersion}
        />
      )}
    </div>
  );
};

export default AdminPanel;
