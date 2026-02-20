import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

useEffect(() => {
  API.get(`/users/${id}`)
    .then(res => {
      setName(res.data.name);
      setEmail(res.data.email);
    })
    .catch(err => console.log(err));
}, [id]);

     
  

  const handleSubmit = (e) => {
    e.preventDefault();

    API.put(`/users/${id}`, { name, email })
      .then(() => alert("User updated ✅"))
      .catch(err => console.log(err));
  };
  const handleUpdate = (e) => {
  e.preventDefault();

  API.put(`/users/${id}`, { name, email })
    .then(() => {
      alert("Updated ✅");
      navigate("/users");   // ⭐ redirect
    })
    .catch(err => console.log(err));
};


  return (
    <div style={{ padding: 20 }}>
      <h2>Edit User</h2>

      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e=>setName(e.target.value)} />
        <br/><br/>

        <input value={email} onChange={e=>setEmail(e.target.value)} />
        <br/><br/>

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditUser;
