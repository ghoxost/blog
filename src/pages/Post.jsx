import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const Post = ({ posts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts[id];

  if (!post) {
    return (
      <div className="add-container">
        <h1>Post not found</h1>
        <button onClick={() => navigate("/")}>Back Home</button>
      </div>
    );
  }

  return (
    <div className="post-page fade-in">
      <h1 className="post-title">{post.title}</h1>
      <div className="post-content">{post.content}</div>
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>
    </div>
  );
};

export default Post;
