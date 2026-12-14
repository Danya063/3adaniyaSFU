import { nanoid } from "nanoid";
import React, { useState } from "react";
const currency = new Intl.NumberFormat("ru-RU",{style:"currency",currency:"RUB"});
const blank = {name:"",price:"",quantity:""};
export default function Shopping({products,save,remove}) {
  const [draft,setDraft] = useState(blank);
  const [editing,setEditing] = useState(null);
  const [error,setError] = useState("");
  function reset() { setDraft(blank); setEditing(null); setError(""); }
  function edit(product) {
    document.querySelector("form input").focus();
    setEditing(product.id);
    setDraft({name:product.name, price:String(product.cents/100), quantity:String(product.quantity)});
    setError("");
  }
  function submit(e) {
    e.preventDefault();
    const price = draft.price.trim().replace(",",".");
    const quantity = Number(draft.quantity);
    if (!draft.name.trim() || !/^\d{1,7}(?:\.\d{1,2})?$/.test(price) || Number(price)<=0 ||
        !/^\d{1,5}$/.test(draft.quantity) || quantity<=0) {
      setError("Введите название, положительную цену (до двух знаков после запятой) и целое количество от 1 до 99999.");
      return;
    }
    const cents = Math.round(Number(price)*100);
    const total = products.reduce((sum,p) => sum + (p.id === editing ? 0 : p.cents*p.quantity), cents*quantity);
    if (!Number.isSafeInteger(total)) { setError("Сумма превышает допустимую."); return; }
    save({id:editing ?? nanoid(), name:draft.name.trim(), cents, quantity});
    reset();
  }
  function field(key,label,mode) {
    return <label>{label}<input required maxLength={key==="name"?120:16} inputMode={mode} value={draft[key]}
      onChange={e => setDraft({...draft,[key]:e.target.value})}/></label>;
  }
  return <><h1>Калькулятор покупок</h1><form className="shopping" onSubmit={submit}>{field("name","Товар","text")}{field("price","Цена, ₽","decimal")}{field("quantity","Количество","numeric")}
    <button>{editing?"Сохранить":"Добавить"}</button>{editing && <button type="button" onClick={reset}>Отмена</button>}<output>{error}</output></form>
    <div className="table-scroll"><table><thead><tr>{["Товар","Цена","Количество","Стоимость","Действия"].map(t=><th key={t}>{t}</th>)}</tr></thead>
    <tbody>{products.map(p=><tr key={p.id} onDoubleClick={()=>edit(p)}><td>{p.name}</td><td>{currency.format(p.cents/100)}</td><td>{p.quantity}</td><td>{currency.format(p.cents*p.quantity/100)}</td>
    <td><button onClick={()=>edit(p)}>Изменить</button> <button onClick={()=>{remove(p.id);if(editing===p.id) reset();}}>Удалить</button></td></tr>)}</tbody></table></div>
    <p>Итого: <strong>{currency.format(products.reduce((s,p)=>s+p.cents*p.quantity,0)/100)}</strong></p></>;
}
