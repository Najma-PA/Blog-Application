
import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch existing blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const blogRef = doc(db, "blogs", id);
        const blogSnapshot = await getDoc(blogRef);

        if (blogSnapshot.exists()) {
          const blogData = blogSnapshot.data();

          setTitle(blogData.title);
          setContent(blogData.content);
        } else {
          alert("Blog not found!");
          navigate("/blogs");
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
        alert("Failed to load blog.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, navigate]);

  // Update blog
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const blogRef = doc(db, "blogs", id);

      await updateDoc(blogRef, {
        title: title.trim(),
        content: content.trim(),
        updatedAt: serverTimestamp(),
      });

      alert("Blog updated successfully!");
      navigate("/blogs");

    } catch (error) {
      console.error("Error updating blog:", error);
      alert("Failed to update blog.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="form-page">
        <main className="form-container">
          <p>Loading blog...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="form-page">
      <main className="form-container">
        <div className="form-card">

          <h1>Edit Your Blog</h1>

          <p className="form-subtitle">
            Make changes to your story and save your updates.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Blog Title</label>

            <input
              id="title"
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label htmlFor="content">Blog Content</label>

            <textarea
              id="content"
              placeholder="Write your blog content"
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
                disabled={saving}
              >
                {saving ? "Updating..." : "Update Blog"}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
}

export default EditBlog;
