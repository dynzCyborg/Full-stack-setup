const cors = require("cors");
const express = require("express");
const app = express();
app.use(cors());
// Middleware to parse JSON
app.use(express.json());

//In-memory-users database
let users = [
  { id: 1, name: "Dylan Zuze", email: "zuzedylan@gmail.com" },
  { id: 2, name: "Divine Zuze", email: "zuzedivine@gmail.com" }
];

//Add a user
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

//Get all user
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

//Get one user
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
});

//Update a user
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  user.name = name;
  user.email = email;

  res.status(200).json(user);
});

//Delete a user
app.delete("/users/:id", (req, res) => {
  const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(userIndex, 1);
  res.status(204).send();
});


// Test route
app.get("/", (req, res) => {
  res.send("Users API is running 🚀");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

