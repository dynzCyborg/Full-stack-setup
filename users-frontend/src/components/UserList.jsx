import { deleteUser } from "../services/api";

export default function UserList({ users, onUserDeleted }) {
  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      onUserDeleted(id);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{user.name}</span>
          <button onClick={() => handleDelete(user.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
