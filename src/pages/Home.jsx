import { Link } from "react-router-dom";
import React from "react";

export const Home = ({ posts }) => {
  return (
    <div className="house">
      <h1>Welcome to the blog home page</h1>
      {posts.length === 0 ? (
        <p>No blog yet</p>
      ) : (
        <div className="blog-list">
          {posts.map((post, index) => (
            <Link key={index} to={`/post/${index}`} className="blog-item">
              {post.title}
            </Link>
          ))}
        </div>
      )}
      <Link to="/add" className="add-button">
        +
      </Link>
    </div>
  );
};

export default Home;
