const apiUrl = "http://localhost:3000/users"; // Your API endpoint

const usersTableBody = document.querySelector("#usersTable tbody");
const userForm = document.getElementById("userForm");

// Fetch and display all users
async function fetchUsers() {
  usersTableBody.innerHTML = ""; // clear table
  try {
    const res = await fetch(apiUrl);
    const users = await res.json();
    users.forEach(user => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
          <button class="delete" onclick="deleteUser(${user.id})">Delete</button>
        </td>
      `;
      usersTableBody.appendChild(row);
    });
  } catch (err) {
    console.error("Error fetching users:", err);
  }
}

// Add a new user
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
    if (res.ok) {
      userForm.reset();
      fetchUsers(); // refresh table
    } else {
      alert("Failed to add user");
    }
  } catch (err) {
    console.error(err);
  }
});

// Delete a user
async function deleteUser(id) {
  try {
    const res = await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    if (res.status === 204) {
      fetchUsers();
    } else {
      alert("Failed to delete user");
    }
  } catch (err) {
    console.error(err);
  }
}

// Load users when page loads
fetchUsers();
