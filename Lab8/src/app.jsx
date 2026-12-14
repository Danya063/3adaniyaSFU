import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppView from "./components/AppView.jsx";
import { loadPosts, storePosts } from "./persistence.js";

function AppComponent() {
  const [products,setProducts] = useState([]);
  const [posts,setPosts] = useState(loadPosts);
  function updatePosts(next) { storePosts(next); setPosts(next); }
  function saveProduct(product) {
    setProducts(list => list.some(item => item.id === product.id)
      ? list.map(item => item.id === product.id ? product : item)
      : [...list, product]);
  }
  function removeProduct(id) { setProducts(list => list.filter(item => item.id !== id)); }
  function addPost(post) { updatePosts([post, ...posts]); }
  function removePost(id) { updatePosts(posts.filter(post => post.id !== id)); }
  return <AppView products={products} posts={posts} saveProduct={saveProduct}
    removeProduct={removeProduct} addPost={addPost} removePost={removePost} />;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter><AppComponent /></BrowserRouter>
);
