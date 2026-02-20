import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: 220,
      height: "100vh",
      background: "#111",
      color: "#fff",
      padding: 20
    }}>
      <h2>Admin</h2>

      <p><Link to="/" style={{color:"#fff"}}>Dashboard</Link></p>
      <p><Link to="/users" style={{color:"#fff"}}>Users</Link></p>
      <p><Link to="/add-user" style={{color:"#fff"}}>Add User</Link></p>

    </div>
  );
}

export default Sidebar;
