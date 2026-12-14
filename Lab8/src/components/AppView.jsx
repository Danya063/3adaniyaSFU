import React from "react";
import { Routes, Route, Link, NavLink, Navigate, useNavigate, useParams } from "react-router-dom";
import Shopping from "./Shopping.jsx";
import FormAdd from "./FormAdd.jsx";
import List, { Post } from "./List.jsx";

function Details({ posts, remove }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(item => item.id === id);
  return <>
    <Link to="/journal">← Все публикации</Link>
    {post ? <>
      <Post post={post} />
      <button onClick={() => { remove(id); navigate("/journal"); }}>Удалить</button>
    </> : <h1>Публикация не найдена</h1>}
  </>;
}

export default function AppView({ products, posts, saveProduct, removeProduct, addPost, removePost }) {
  const navigate = useNavigate();
  return <main>
    <small>REACT  /  08</small>
    <nav>
      <NavLink to="/shop">1. Покупки</NavLink>
      <NavLink to="/posts">2. Посты</NavLink>
      <NavLink to="/journal">3. Журнал</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Navigate replace to="/shop" />} />
      <Route path="/shop" element={
        <Shopping products={products} save={saveProduct} remove={removeProduct} />
      } />
      <Route path="/posts" element={<>
        <h1>Публикации</h1>
        <FormAdd add={addPost} />
        <List posts={posts} remove={removePost} />
      </>} />
      <Route path="/journal" element={<>
        <h1>Журнал</h1>
        <Link to="/journal/new">Создать публикацию</Link>
        <List posts={posts} remove={removePost} linked />
      </>} />
      <Route path="/journal/new" element={<>
        <Link to="/journal">← Все публикации</Link>
        <h1>Новая публикация</h1>
        <FormAdd add={post => { addPost(post); navigate("/journal"); }} />
      </>} />
      <Route path="/journal/:id" element={<Details posts={posts} remove={removePost} />} />
      <Route path="*" element={<h1>Страница не найдена</h1>} />
    </Routes>
  </main>;
}
