const key = "sfu-08-lab9-posts";
export function loadPosts() {
  try { const data=JSON.parse(localStorage.getItem(key)); return Array.isArray(data)?data:[]; }
  catch { return []; }
}
export function storePosts(posts) { localStorage.setItem(key,JSON.stringify(posts)); }
