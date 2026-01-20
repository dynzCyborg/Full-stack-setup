import "./App.css";
import { useEffect, useState } from "react";
import { getUsers } from "./services/api";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Loader from "./components/Loader";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch((err) => alert(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app">
      <h1>Users</h1>

      <UserForm onUserAdded={(user) => setUsers([...users, user])} />

     {loading ? (
  <Loader />
) : (
  <UserList
    users={users}
    onUserDeleted={(id) =>
      setUsers(users.filter((user) => user.id !== id))
    }
  />
)}

    </div>
  );

  
}
