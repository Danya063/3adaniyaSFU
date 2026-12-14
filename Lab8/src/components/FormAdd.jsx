import { nanoid } from "nanoid";
import React,{useState} from "react";
export default function FormAdd({ add }) {
  const [title,setTitle] = useState("");
  const [body,setBody] = useState("");
  const [error,setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) { setError("Заполните заголовок и текст."); return; }
    add({id:nanoid(),title:title.trim(),body:body.trim(),date:new Date().toISOString()});
    setTitle(""); setBody(""); setError("");
  }
  return <form onSubmit={submit}><label>Заголовок<input required maxLength="160" value={title} onChange={e=>setTitle(e.target.value)}/></label>
    <label>Текст<textarea required maxLength="10000" value={body} onChange={e=>setBody(e.target.value)}/></label>
    <button>Опубликовать</button><output>{error}</output></form>;
}
