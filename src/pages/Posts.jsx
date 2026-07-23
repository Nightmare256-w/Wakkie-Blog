import React, { useCallback, useEffect, useState } from "react";
import Floatingbtn from "../components/Floatingbtn";
import Pagination from "../components/Pagination";
import { getAllPosts } from "../api/postsApi";
import { usePagination } from "../hooks/usePagination";

const PAGE_SIZE = 10;

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fromCache, setFromCache] = useState(false);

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
      const { data, fromCache: cached } = await getAllPosts({ skipCache });
      setPosts(data);
      setFromCache(cached);
    } catch {
      setError("Could not load posts. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    goToPage(1);
  };

  return (
    <>
      <div className="posts-page">
        <div className="posts-page-header">
          
          <div className="posts-page-actions">
            {fromCache && !loading && (
              <span className="cache-badge">{console.log(fromCache)}</span>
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
              {paginatedItems.map((post) => (
                <li key={post.id} className="post-item">
                  <strong>{post.title}</strong>
                  <p>{post.body}</p>
                </li>
              ))}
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
      <Floatingbtn onPostCreated={handlePostCreated} />
    </>
  );
}

export default Posts;
