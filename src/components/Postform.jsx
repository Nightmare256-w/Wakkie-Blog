import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { createPost, updatePost } from "../api/postsApi";

function Postform({ post, onClose, onPostCreated, onPostUpdated }) {
  const isEditing = Boolean(post);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.body);
    } else {
      setTitle("");
      setContent("");
    }
  }, [post]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setSubmitting(true);

    try {
      if (isEditing) {
        const updatedPost = await updatePost(post.id, {
          title: title.trim(),
          body: content.trim(),
          userId: post.userId ?? 1,
        });
        onPostUpdated?.(updatedPost);
        toast.success("Post updated successfully");
      } else {
        const newPost = await createPost({
          title: title.trim(),
          body: content.trim(),
          userId: 1,
        });
        onPostCreated?.(newPost);
        toast.success("Post created successfully");
      }

      onClose();
    } catch {
      toast.error(isEditing ? "Failed to update post" : "Failed to create post");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="post-form-overlay" onClick={onClose}>
      <div
        className="post-form"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-form-title"
      >
        <div className="post-form-header">
          <h3 id="post-form-title">{isEditing ? "Edit Post" : "Create Post"}</h3>
          <button
            type="button"
            className="post-form-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form className="post-form-body" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={submitting}
            rows={5}
            required
          />
          <div className="post-form-actions">
            <button
              type="button"
              className="post-form-btn post-form-btn--cancel"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="post-form-btn post-form-btn--submit"
              disabled={submitting}
            >
              {submitting
                ? isEditing
                  ? "Saving..."
                  : "Creating..."
                : isEditing
                  ? "Save Changes"
                  : "Create Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Postform;
