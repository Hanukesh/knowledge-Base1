import React from "react";
import "./FeaturesShowcase.css";

function FeaturesShowcase() {
  return (
    <div className="features-showcase-container">
      <div className="features-header">
        <h2>Platform Features</h2>
        <p>Discover what makes Knowledge Hub Pro the best solution for your team</p>
      </div>

      <div className="features-grid">
        {/* Rich Content Feature */}
        <div className="feature-card">
          <div className="feature-icon">📄</div>
          <h3>Rich Content</h3>
          <p className="feature-desc">
            Create and manage comprehensive articles with support for rich text formatting, code blocks, images, and multimedia content.
          </p>
          <div className="feature-details">
            <h4>Included:</h4>
            <ul>
              <li>✓ Text formatting (bold, italic, underline)</li>
              <li>✓ Code syntax highlighting</li>
              <li>✓ Lists and numbered sequences</li>
              <li>✓ Image embedding</li>
              <li>✓ Tables and structured data</li>
              <li>✓ Version history tracking</li>
              <li>✓ Draft and publish workflows</li>
              <li>✓ Tag-based organization</li>
            </ul>
          </div>
          <button className="feature-btn">Learn More →</button>
        </div>

        {/* Smart Search Feature */}
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Smart Search</h3>
          <p className="feature-desc">
            Powerful full-text search engine that finds exactly what you need in seconds, with intelligent filtering and ranking.
          </p>
          <div className="feature-details">
            <h4>Capabilities:</h4>
            <ul>
              <li>✓ Full-text search across all content</li>
              <li>✓ Filter by tags and categories</li>
              <li>✓ Sort by relevance and date</li>
              <li>✓ Search suggestions</li>
              <li>✓ Advanced query support</li>
              <li>✓ Search highlighting</li>
              <li>✓ Instant results</li>
              <li>✓ Popular searches</li>
            </ul>
          </div>
          <button className="feature-btn">Explore Search →</button>
        </div>

        {/* Easy Publishing Feature */}
        <div className="feature-card">
          <div className="feature-icon">✏️</div>
          <h3>Easy Publishing</h3>
          <p className="feature-desc">
            Streamlined publishing workflow that makes it simple to share knowledge with your team. From draft to published in minutes.
          </p>
          <div className="feature-details">
            <h4>Features:</h4>
            <ul>
              <li>✓ Intuitive editor interface</li>
              <li>✓ Draft/publish workflow</li>
              <li>✓ Instant publishing</li>
              <li>✓ Automatic formatting</li>
              <li>✓ Metadata management</li>
              <li>✓ Status tracking</li>
              <li>✓ Quick actions</li>
              <li>✓ Bulk operations</li>
            </ul>
          </div>
          <button className="feature-btn">Start Publishing →</button>
        </div>
      </div>

      {/* Additional Benefits Section */}
      <div className="benefits-section">
        <h2>Why Teams Love Knowledge Hub Pro</h2>
        <div className="benefits-grid">
          <div className="benefit-item">
            <span className="benefit-icon">⚡</span>
            <h4>Lightning Fast</h4>
            <p>Optimized for speed and performance</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">🔒</span>
            <h4>Secure</h4>
            <p>Enterprise-grade security features</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">📱</span>
            <h4>Responsive</h4>
            <p>Works great on any device</p>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">👥</span>
            <h4>Collaborative</h4>
            <p>Built for team productivity</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="features-cta">
        <h2>Ready to get started?</h2>
        <p>Join teams around the world using Knowledge Hub Pro</p>
        <div className="cta-buttons">
          <button className="cta-btn primary">Create Your First Article</button>
          <button className="cta-btn secondary">Explore Examples</button>
        </div>
      </div>
    </div>
  );
}

export default FeaturesShowcase;
