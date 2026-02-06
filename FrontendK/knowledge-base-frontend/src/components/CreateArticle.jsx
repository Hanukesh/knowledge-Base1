import { useState } from "react";
import API from "../api/articleApi";
import "./CreateArticle.css";

const CreateArticle = () => {
  const [form, setForm] = useState({
    title: "",
    content: "",
    createdBy: "Admin",
    role: "Trainer",
    tags: ""
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitArticle = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      setMessageType("error");
      setMessage("Please fill in all required fields");
      return;
    }

    // Enforce that only Trainer or Admin roles can create articles in the UI
    if (!(form.role === "Trainer" || form.role === "Admin")) {
      setMessageType("error");
      setMessage("Only users with role 'Trainer' or 'Admin' may create articles.");
      return;
    }

    try {
      await API.post("/create", {
        ...form,
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag)
      });

      setMessageType("success");
      setMessage("✓ Article created as Draft successfully!");
      setForm({ title: "", content: "", createdBy: "Admin", role: "Trainer", tags: "" });

      setTimeout(() => setMessage(""), 5000);
    } catch (error) {
      setMessageType("error");
      setMessage("Error creating article. Please try again.");
    }
  };

  const resetForm = () => {
    setForm({ title: "", content: "", createdBy: "Admin", role: "Trainer", tags: "" });
    setMessage("");
  };

  return (
    <div className="create-article-container">
      <h2>✏️ Create New Article</h2>

      {message && (
        <div className={`${messageType}-message`}>
          {message}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">Article Title *</label>
        <input
          id="title"
          name="title"
          placeholder="Enter article title"
          value={form.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">Content *</label>
        <textarea
          id="content"
          name="content"
          placeholder="Write your article content here..."
          value={form.content}
          onChange={handleChange}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div className="form-group">
          <label htmlFor="createdBy">Author</label>
          <input
            id="createdBy"
            name="createdBy"
            value={form.createdBy}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option value="Trainer">Trainer</option>
            <option value="Admin">Admin</option>
            <option value="Developer">Developer</option>
            <option value="Manager">Manager</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags">Tags</label>
        <input
          id="tags"
          name="tags"
          placeholder="Separate tags with commas (e.g., javascript, react, tutorial)"
          value={form.tags}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button className="form-btn form-btn-submit" onClick={submitArticle}>
          📤 Create Article
        </button>
        <button className="form-btn form-btn-reset" onClick={resetForm}>
          🔄 Clear Form
        </button>
      </div>
    </div>
  );
};

export default CreateArticle;
