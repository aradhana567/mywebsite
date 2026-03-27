// Add user function
function addUser() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const location = document.getElementById("location").value;

  if (!name  !role  !location) {
    alert("Fill all fields");
    return;
  }

  const ul = document.getElementById("users");

  const li = document.createElement("li");
  li.innerText = name + " - " + role + " - " + location;
  ul.appendChild(li);

  const msg = document.getElementById("message");
  msg.innerText = "✅ Data saved successfully!";

  setTimeout(function() {
    msg.innerText = "";
  }, 2000);

  document.getElementById("name").value = "";
  document.getElementById("role").value = "";
  document.getElementById("location").value = "";
}