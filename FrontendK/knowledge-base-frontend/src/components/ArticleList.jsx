import { useEffect, useState } from "react";
import API from "../api/articleApi";
import "./ArticleList.css";

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await API.get("/published");
        setArticles(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching articles:", error);
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div className="article-list-container">
      <h2>📚 Published Articles</h2>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
          Loading articles...
        </div>
      ) : articles.length === 0 ? (
        <div className="no-articles">
          No published articles yet. Check back soon!
        </div>
      ) : (
        <>
          <p style={{ color: "#667eea", fontWeight: 600, marginBottom: "20px" }}>
            Found {articles.length} article{articles.length !== 1 ? "s" : ""}
          </p>
          <div className="articles-grid">
            {articles.map((article) => (
              <div key={article._id} className="article-card">
                <h3>{article.title}</h3>
                <p>{article.content}</p>
                {article.tags && article.tags.length > 0 && (
                  <div className="article-tags">
                    {article.tags.map((tag, idx) => (
                      <span key={idx} className="article-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="article-meta">
                  <span>By {article.createdBy}</span>
                  <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ArticleList;
