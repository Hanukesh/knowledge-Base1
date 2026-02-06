import { useState } from "react";
import API from "../api/articleApi";
import "./SearchArticles.css";

const SearchArticles = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!query.trim()) {
      return;
    }

    setLoading(true);
    try {
      const res = await API.get(`/search?q=${encodeURIComponent(query)}`);
      setResults(res.data);
      setHasSearched(true);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      setHasSearched(true);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };

  return (
    <div className="search-articles-container">
      <h2>🔍 Search Articles</h2>

      <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Enter keywords to search articles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="search-btn" onClick={search} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {hasSearched && (
        <div className="search-results">
          {loading ? (
            <div style={{ textAlign: "center", color: "#999", padding: "20px" }}>
              Searching...
            </div>
          ) : results.length === 0 ? (
            <div className="no-results">
              No articles found for "{query}". Try different keywords!
            </div>
          ) : (
            <>
              <p className="results-count">
                Found {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              <div className="search-results">
                {results.map((article) => (
                  <div key={article._id} className="search-result-item">
                    <h4>{article.title}</h4>
                    <p>{article.content.substring(0, 200)}...</p>
                    <div
                      style={{
                        marginTop: "10px",
                        fontSize: "12px",
                        color: "#999"
                      }}
                    >
                      By {article.createdBy} • {new Date(article.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchArticles;
