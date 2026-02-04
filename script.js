let posts = [];
let originalPosts = [];

fetch("https://raw.githubusercontent.com/datchua/Buoi2/main/db.json")
  .then(res => res.json())
  .then(data => {
    posts = data.posts;
    originalPosts = [...posts];
    renderTable(posts);
  })
  .catch(err => console.error("Lỗi fetch:", err));

function renderTable(data) {
  const table = document.getElementById("postTable");
  table.innerHTML = "";
  data.forEach(p => {
    table.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.title}</td>
        <td>${p.views}</td>
      </tr>
    `;
  });
}

function searchByTitle() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const result = originalPosts.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );
  renderTable(result);
}

function sortTitleAsc() {
  posts.sort((a, b) => a.title.localeCompare(b.title));
  renderTable(posts);
}

function sortTitleDesc() {
  posts.sort((a, b) => b.title.localeCompare(a.title));
  renderTable(posts);
}

function sortViewsAsc() {
  posts.sort((a, b) => a.views - b.views);
  renderTable(posts);
}

function sortViewsDesc() {
  posts.sort((a, b) => b.views - a.views);
  renderTable(posts);
}
