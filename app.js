// Load backend data first
fetch('./data/users.json')
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("users", JSON.stringify(data));
    displayUsers();
  });

// Display users
function displayUsers() {
  const ul = document.getElementById("users");
  ul.innerHTML = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = ${user.name} - ${user.role} - ${user.location};
    ul.appendChild(li);
  });
}

// Add user
function addUser() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const location = document.getElementById("location").value;

  if (!name  !role  !location) return;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  users.push({ name, role, location });

  localStorage.setItem("users", JSON.stringify(users));

  displayUsers();

  // clear inputs
  document.getElementById("name").value = "";
  document.getElementById("role").value = "";
  document.getElementById("location").value = "";
}