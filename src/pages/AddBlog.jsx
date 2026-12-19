
import { useState } from "react";
import {
  addDoc,
  collection,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import Toast from "../components/common/Toast";

function AddBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    setLoading(true);

    try {
      await addDoc(collection(db, "blogs"), {
        title: title.trim(),
        content: content.trim(),
        authorId: user.uid,
        authorName: user.displayName || user.email,
        authorEmail: user.email,
        createdAt: serverTimestamp(),
      });

      setToast({
        message: "Blog published successfully!",
        type: "success",
      });

      setTimeout(() => navigate("/blogs"), 1500);

    } catch (error) {
      console.error("Error adding blog:", error);

      setToast({
        message: "Failed to publish blog. Please try again.",
        type: "error",
      });
      //alert("Failed to add blog.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">

      <main className="form-container">
        <div className="form-card">

          <h1>Create a New Blog</h1>

          <p className="form-subtitle">
            Share your thoughts and stories with the community.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Blog Title</label>

            <input
              id="title"
              type="text"
              placeholder="Enter your blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label htmlFor="content">Blog Content</label>

            <textarea
              id="content"
              placeholder="Write your story here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              required
            />

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/blogs")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
                disabled={loading}
              >
                {loading ? "Publishing..." : "Publish Blog"}
              </button>
            </div>
          </form>

        </div>
      </main>
      <Toast
        message={toast.message}
        type={toast.type}
      />
    </div>
  );
}

export default AddBlog;
