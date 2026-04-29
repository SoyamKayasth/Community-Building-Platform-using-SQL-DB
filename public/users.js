/* ---------- NORMALIZE DATA ---------- */
const users = rawUsers.map(u => ({
  id: u.id,
  name: u.username || "Unnamed User",
  img: u.avatar || "/images/default-user.png",
  role: u.role || "user",
  city: u.city || "Unknown",
  country: u.country || "N/A",
  skills: u.role || ""
}));

const usersPerPage = 12;
let currentPage = 1;
let filteredUsers = [...users];

const usersGrid = document.getElementById("usersGrid");
const pagination = document.getElementById("pagination");

/* ---------- RENDER USERS ---------- */
function renderUsers() {
  usersGrid.innerHTML = "";

  if (filteredUsers.length === 0) {
    usersGrid.innerHTML = "<p>No users found.</p>";
    pagination.innerHTML = "";
    return;
  }

  const start = (currentPage - 1) * usersPerPage;
  const end = start + usersPerPage;
  const pageUsers = filteredUsers.slice(start, end);

  pageUsers.forEach(user => {
    usersGrid.innerHTML += `
      <div class="user-card">
        <img src="${user.img}" alt="${user.name}">
        <h3>${user.name}</h3>

        <span class="role ${user.role}">
          ${user.role}
        </span>

        <p class="meta">
          📍 ${user.city} • ${user.country}
        </p>

        <a href="/users/${user.id}" class="detailBtn">
          View Profile
        </a>
      </div>
    `;
  });

  renderPagination();
}

/* ---------- PAGINATION ---------- */
function renderPagination() {
  pagination.innerHTML = "";

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentPage = i;
      renderUsers();
    });

    pagination.appendChild(btn);
  }
}

/* ---------- SEARCH ---------- */
document.getElementById("searchInput").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(value) ||
    u.skills.toLowerCase().includes(value)
  );

  currentPage = 1;
  renderUsers();
});

/* ---------- ROLE FILTER ---------- */
document.getElementById("roleFilter").addEventListener("change", e => {
  const role = e.target.value;

  filteredUsers =
    role === "all"
      ? [...users]
      : users.filter(u => u.role === role);

  currentPage = 1;
  renderUsers();
});

// /* ---------- HELPERS ---------- */
// function formatRole(role) {
//   if (role == "fullstack") return "Full Stack Developer";
//   if (role == "frontend") return "Frontend Developer";
//   if (role == "analyst") return "Data Analyst";
//   return "Member";
// }

/* ---------- INIT ---------- */
renderUsers();

