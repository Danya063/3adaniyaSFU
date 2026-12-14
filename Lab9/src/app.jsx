import { BrowserRouter } from "react-router-dom";
import React,{useSyncExternalStore} from "react";
import {createRoot} from "react-dom/client";
import store from "./store.jsx";
import * as actions from "./actions/actions.jsx";
import AppView from "./components/AppView.jsx";
function AppComponent() {
  const state = useSyncExternalStore(store.subscribe,store.getState);
  return <AppView {...state} saveProduct={p=>store.dispatch(actions.saveProduct(p))}
    removeProduct={id=>store.dispatch(actions.removeProduct(id))}
    addPost={p=>store.dispatch(actions.addPost(p))} removePost={id=>store.dispatch(actions.removePost(id))}/>;
}
createRoot(document.getElementById("root")).render(<BrowserRouter><AppComponent /></BrowserRouter>);
