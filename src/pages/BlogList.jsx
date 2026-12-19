
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import DeleteConfirmation from "../components/common/DeleteConfirmation";

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = (id) => {
    setSelectedBlogId(id);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const querySnapshot = await getDocs(
          collection(db, "blogs")
        );

        const blogData = querySnapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setBlogs(blogData);

      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleDelete = async () => {
  if (!selectedBlogId) return;

  setDeleting(true);

  try {
    await deleteDoc(doc(db, "blogs", selectedBlogId));

    setBlogs((prevBlogs) =>
      prevBlogs.filter((blog) => blog.id !== selectedBlogId)
    );

    setShowDeleteModal(false);
    setSelectedBlogId(null);

  } catch (error) {
    console.error("Error deleting blog:", error);
    alert("Failed to delete blog.");

  } finally {
    setDeleting(false);
  }
};

  if (loading) {
    return (
      <div className="blog-page">
        <main className="blog-container">
          <p>Loading blogs...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="blog-page">
      
      <main className="blog-container">

        <div className="blog-heading">
          <div>
            <h1>Explore Blogs</h1>
            <p>
              Discover stories and ideas shared by our community.
            </p>
          </div>

          <Link to="/add-blog" className="add-blog-btn">
            + Create Blog
          </Link>
        </div>

        {blogs.length === 0 ? (
          <div className="empty-state">
            <h2>No blogs yet!</h2>
            <p>Be the first one to share a story.</p>

            <Link to="/add-blog" className="add-blog-btn">
              Create Your First Blog
            </Link>
          </div>
        ) : (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <article className="blog-card" key={blog.id}>

                <div className="blog-card-content">
                  <h2>{blog.title}</h2>

                  <p>{blog.content}</p>

                  <div className="blog-author">
                    By {blog.authorName || blog.authorEmail || "Unknown"}
                  </div>
                </div>

                {user && blog.authorId === user.uid && (
                  <div className="blog-actions">
                    <Link
                      to={`/edit-blog/${blog.id}`}
                      className="edit-btn"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => confirmDelete(blog.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                )}

              </article>
            ))}
          </div>

        )}

      </main>
      <DeleteConfirmation
        isOpen={showDeleteModal}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedBlogId(null);
        }}
        onConfirm={handleDelete}
        loading={deleting}
      />

    </div>
  );
}

export default BlogList;
