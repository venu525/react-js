import React, { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { getUsers, deleteUser } from "../services/userService";

function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchUsers = () => {
    getUsers()
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Delete user?")) return;

       deleteUser(id)
      .then(() => fetchUsers())
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Users</h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "#fff"
      }}>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th style={th}>ID</th>
            <th style={th}>Name</th>
            <th style={th}>Email</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={td}>{user.id}</td>
              <td style={td}>{user.name}</td>
              <td style={td}>{user.email}</td>
              <td style={td}>
                <button onClick={() => navigate(`/edit-user/${user.id}`)}>
                  Edit
                </button>

                <button
                  style={{ marginLeft: 10, color: "red" }}
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  border: "1px solid #ddd",
  padding: 10,
  textAlign: "left"
};

const td = {
  border: "1px solid #ddd",
  padding: 10
};

export default UserList;
