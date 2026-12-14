export default function products(state=[],action) {
  switch(action.type) {
    case "products/save": return state.some(p=>p.id===action.product.id)
      ? state.map(p=>p.id===action.product.id?action.product:p) : [...state,action.product];
    case "products/remove": return state.filter(p=>p.id!==action.id);
    default: return state;
  }
}
