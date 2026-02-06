import { useState } from "react";
import CreateArticle from "./components/CreateArticle";
import AdminPanel from "./components/AdminPanel";
import SearchArticles from "./components/SearchArticles";
import ArticleList from "./components/ArticleList";
import FeaturesShowcase from "./components/FeaturesShowcase";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-container">
      {/* Header/Navigation */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <h1>📚 Knowledge Hub Pro</h1>
            <p >Professional knowledge management platform</p>
          </div>
          <nav className="nav-menu">
            <button 
              className={`nav-btn ${activeTab === "home" ? "active" : ""}`}
              onClick={() => setActiveTab("home")}
            >
              Home
            </button>
            <button 
              className={`nav-btn ${activeTab === "articles" ? "active" : ""}`}
              onClick={() => setActiveTab("articles")}
            >
              Articles
            </button>
            <button 
              className={`nav-btn ${activeTab === "features" ? "active" : ""}`}
              onClick={() => setActiveTab("features")}
            >
              Features
            </button>
            <button 
              className={`nav-btn ${activeTab === "search" ? "active" : ""}`}
              onClick={() => setActiveTab("search")}
            >
              Search
            </button>
            <button 
              className={`nav-btn ${activeTab === "create" ? "active" : ""}`}
              onClick={() => setActiveTab("create")}
            >
              Create
            </button>
            <button 
              className={`nav-btn ${activeTab === "admin" ? "active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              Admin
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Home Tab */}
        {activeTab === "home" && (
          <section className="hero-section">
            <div className="hero-content">
              <h2>Welcome to Knowledge Hub Pro</h2>
              <p>A modern platform to organize, share, and discover expert knowledge. Empower your team with the information they need.</p>
              <div className="hero-buttons">
                <button className="btn btn-primary" onClick={() => setActiveTab("articles")}>
                  Browse Articles
                </button>
                <button className="btn btn-secondary" onClick={() => setActiveTab("search")}>
                  Search Knowledge
                </button>
              </div>
            </div>
            <div className="stats">
              <div className="stat-card" onClick={() => setActiveTab("features")} style={{ cursor: "pointer" }}>
                <span className="stat-icon">📄</span>
                <h3>Rich Content</h3>
                <p>Comprehensive guides and tutorials</p>
              </div>
              <div className="stat-card" onClick={() => setActiveTab("features")} style={{ cursor: "pointer" }}>
                <span className="stat-icon">🔍</span>
                <h3>Smart Search</h3>
                <p>Find what you need instantly</p>
              </div>
              <div className="stat-card" onClick={() => setActiveTab("features")} style={{ cursor: "pointer" }}>
                <span className="stat-icon">✏️</span>
                <h3>Easy Publishing</h3>
                <p>Share your knowledge and expertise</p>
              </div>
            </div>
          </section>
        )}

        {/* Articles Tab */}
        {activeTab === "articles" && (
          <section className="section">
            <ArticleList />
          </section>
        )}

        {/* Features Tab */}
        {activeTab === "features" && (
          <section className="section">
            <FeaturesShowcase />
          </section>
        )}

        {/* Search Tab */}
        {activeTab === "search" && (
          <section className="section">
            <SearchArticles />
          </section>
        )}

        {/* Create Tab */}
        {activeTab === "create" && (
          <section className="section">
            <CreateArticle />
          </section>
        )}

        {/* Admin Tab */}
        {activeTab === "admin" && (
          <section className="section">
            <AdminPanel />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024-2025 Knowledge Hub Pro. All rights reserved. | Built for teams that value knowledge sharing</p>
      </footer>
    </div>
  );
}

export default App;
