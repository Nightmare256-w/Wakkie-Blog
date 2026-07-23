import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Postform from "../components/Postform";
import Pagination from "../components/Pagination";
import { deletePost, getPosts } from "../api/postsApi";
import { usePagination } from "../hooks/usePagination";
import { FaEdit, FaTrash, } from "react-icons/fa";
import Floatingbtn from "../components/Floatingbtn";


const PAGE_SIZE = 5;
const USER_ID = 1;

function Myposts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fromCache, setFromCache] = useState(false);
  const [showPostForm, setShowPostForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const {
    currentPage,
    totalPages,
    paginatedItems,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
  } = usePagination(posts, PAGE_SIZE);

  const loadPosts = useCallback(async (skipCache = false) => {
    setLoading(true);
    setError("");

    try {
      const { data, fromCache: cached } = await getPosts(USER_ID, { skipCache });
      setPosts(data);
      setFromCache(cached);
    } catch {
      setError("Could not load your posts. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleCloseForm = () => {
    setShowPostForm(false);
    setEditingPost(null);
  };

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    goToPage(1);
    handleCloseForm();
  };

  const handlePostUpdated = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
    handleCloseForm();
  };

  const handleEditClick = (post) => {
    setEditingPost(post);
    setShowPostForm(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;

    try {
      await deletePost(id, USER_ID);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      toast.success("Post deleted successfully");
    } catch {
      toast.error("Failed to delete post");
    }
  };

  return (
    <>
     
      <div className="myposts-page">
        <div className="posts-page-header">
         
          <div className="posts-page-actions">
            {fromCache && !loading && (
              <span className="cache-badge"></span>
            )}
            <button
              type="button"
              className="refresh-btn"
              onClick={() => loadPosts(true)}
              disabled={loading}
            >
              Refresh
            </button>
          </div>
        </div>

        {loading && <p>Loading posts...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && (
          <>
            <ul className="posts-list">
              {paginatedItems.length === 0 ? (
                <li className="post-item post-item--empty">No posts yet. Create one!</li>
              ) : (
                paginatedItems.map((post) => (
                  <li key={post.id} className="post-item">
                    <strong>{post.title}</strong>
                    <p>{post.body}</p>
                    <div className="post-actions">
                      <button
                        type="button"
                        className="post-action-btn post-action-btn--edit hover:text-blue-500"
                        onClick={() => handleEditClick(post)}
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        className="post-action-btn post-action-btn--delete hover:text-red-500"
                        onClick={() => handleDelete(post.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={PAGE_SIZE}
              onPageChange={goToPage}
              onPrev={prevPage}
              onNext={nextPage}
            />
          </>
        )}
      </div>

      <Floatingbtn />

      {showPostForm && (
        <Postform
          post={editingPost}
          onClose={handleCloseForm}
          onPostCreated={handlePostCreated}
          onPostUpdated={handlePostUpdated}
        />
      )}
    </>
  );
}

export default Myposts;
