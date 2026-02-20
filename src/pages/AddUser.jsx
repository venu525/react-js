import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate(); 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/users", { name, email })
      .then(res => {
        navigate("/users");
        alert("User created ✅");
        setName("");
        setEmail("");
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />
        <br/><br/>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <br/><br/>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;
