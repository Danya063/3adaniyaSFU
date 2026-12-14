import Redux from "../../vendor/redux-runtime.js";
import products from "./product.jsx";
function posts(state=[],action) {
  switch(action.type) {
    case "posts/add": return [action.post,...state];
    case "posts/remove": return state.filter(p=>p.id!==action.id);
    default: return state;
  }
}
export default Redux.combineReducers({products,posts});
