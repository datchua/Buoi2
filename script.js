const BASE_URL = "https://raw.githubusercontent.com/datchua/Buoi2/main/db.json"; 


let posts = [];
let originalPosts = [];
let comments = [];

// ================= LOAD DATA =================
fetch(BASE_URL)
  .then(res => res.json())
  .then(data => {
    posts = data.posts;
    originalPosts = [...posts];
    comments = data.comments;
    renderPosts(posts);
    renderComments(comments);
  });

// ================= POSTS =================

// Hiển thị posts (post xoá mềm sẽ gạch ngang)
function renderPosts(data) {
  const table = document.getElementById("postTable");
  table.innerHTML = "";
  data.forEach(p => {
    const rowClass = p.isDeleted ? "deleted" : "";
    table.innerHTML += `
      <tr class="${rowClass}">
        <td>${p.id}</td>
        <td>${p.title}</td>
        <td>${p.views}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1" onclick="editPost('${p.id}')">Sửa</button>
          <button class="btn btn-danger btn-sm" onclick="softDeletePost('${p.id}')">Xoá mềm</button>
        </td>
      </tr>
    `;
  });
}

// 🔍 Tìm kiếm
function searchByTitle() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const result = originalPosts.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );
  renderPosts(result);
}

// 🔼🔽 Sắp xếp
function sortTitleAsc() {
  posts.sort((a, b) => a.title.localeCompare(b.title));
  renderPosts(posts);
}
function sortTitleDesc() {
  posts.sort((a, b) => b.title.localeCompare(a.title));
  renderPosts(posts);
}
function sortViewsAsc() {
  posts.sort((a, b) => a.views - b.views);
  renderPosts(posts);
}
function sortViewsDesc() {
  posts.sort((a, b) => b.views - a.views);
  renderPosts(posts);
}

// ➕ Thêm post (ID = maxId + 1, dạng chuỗi)
function addPost() {
  const title = document.getElementById("titleInput").value;
  const views = Number(document.getElementById("viewsInput").value);

  const maxId = posts.reduce((max, p) => Math.max(max, Number(p.id)), 0);
  const newPost = {
    id: String(maxId + 1),
    title,
    views,
    isDeleted: false
  };

  posts.push(newPost);
  originalPosts.push(newPost);
  renderPosts(posts);

  document.getElementById("titleInput").value = "";
  document.getElementById("viewsInput").value = "";
}

// ✏ Sửa post
function editPost(id) {
  const post = posts.find(p => p.id === id);
  const newTitle = prompt("Nhập title mới:", post.title);
  const newViews = prompt("Nhập views mới:", post.views);

  if (newTitle !== null && newViews !== null) {
    post.title = newTitle;
    post.views = Number(newViews);
    renderPosts(posts);
  }
}

// 🗑 Xoá mềm post
function softDeletePost(id) {
  const post = posts.find(p => p.id === id);
  post.isDeleted = true;
  renderPosts(posts);
}

// ================= COMMENTS (FULL CRUD) =================

// Hiển thị comments
function renderComments(data) {
  const table = document.getElementById("commentTable");
  table.innerHTML = "";
  data.forEach(c => {
    table.innerHTML += `
      <tr>
        <td>${c.id}</td>
        <td>${c.text}</td>
        <td>${c.postId}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1" onclick="editComment('${c.id}')">Sửa</button>
          <button class="btn btn-danger btn-sm" onclick="deleteComment('${c.id}')">Xoá</button>
        </td>
      </tr>
    `;
  });
}

// ➕ Thêm comment (ID tự tăng)
function addComment() {
  const text = document.getElementById("commentText").value;
  const postId = document.getElementById("commentPostId").value;

  const maxId = comments.reduce((max, c) => Math.max(max, Number(c.id)), 0);
  const newComment = {
    id: String(maxId + 1),
    text,
    postId
  };

  comments.push(newComment);
  renderComments(comments);

  document.getElementById("commentText").value = "";
  document.getElementById("commentPostId").value = "";
}

// ✏ Sửa comment
function editComment(id) {
  const cmt = comments.find(c => c.id === id);
  const newText = prompt("Nhập nội dung mới:", cmt.text);
  if (newText !== null) {
    cmt.text = newText;
    renderComments(comments);
  }
}

// 🗑 Xoá comment (xoá cứng)
function deleteComment(id) {
  comments = comments.filter(c => c.id !== id);
  renderComments(comments);
}
