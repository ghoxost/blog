import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Post from "./pages/Post";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Home posts={posts} />} />
      <Route path="/add" element={<Add setPosts={setPosts} />} />
      <Route path="/post/:id" element={<Post posts={posts} />} />
    </Routes>
  );
}

export default App;
