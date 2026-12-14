import Redux from "../vendor/redux-runtime.js";
import reducer from "./reducer/index.jsx";
import {loadPosts,storePosts} from "./persistence.js";
const store = Redux.createStore(reducer,{products:[],posts:loadPosts()});
let savedPosts = store.getState().posts;
store.subscribe(() => {
  const {posts} = store.getState();
  if (posts !== savedPosts) { storePosts(posts); savedPosts = posts; }
});
export default store;
