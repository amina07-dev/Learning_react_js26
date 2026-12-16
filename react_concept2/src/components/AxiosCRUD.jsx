import axios from "axios";
import React, { useEffect, useState } from "react";

const AxiosCRUD = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5001/users";

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.log("Error Fetching users : ", err);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const clearForm = () => {
    setName("");
    setEmail("");
    setEditId(null);
  };
  const handleAdd = async () => {
    if (!name.trim() || !email.trim()) {
      return alert("Please Enter All fields");
    }
    try {
      await axios.post(API, {
        name: name.trim(),
        email: email.trim(),
      });
      alert("Users added Succesfully");
      clearForm();
      await fetchUsers();
    } catch (err) {
      console.log("Error loading users:", err);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure You want to delete this user")) return;
    try {
      await axios.delete(`${API}/${id}`);
      alert("User Deleted SuccessFully");
      await fetchUsers();
    } catch (err) {
      console.log("Error deleting users : ", err);
    }
  };
  const handleEdit = (user) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const handleUpdatePut = async () => {
    // 1. Check for empty fields
    if (!name.trim() || !email.trim()) {
      alert("Both Name and Email are required.");
      return;
    }
    // 2. Validate name contains only letters and spaces (no numbers or special characters)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name.trim())) {
      alert(
        "Name must contain only letters (no numbers or special characters).",
      );
      return;
    }
    // 3. Validate minimum name length
    if (name.trim().length < 2) {
      alert("Name must be at least 2 characters long.");
      return;
    }
    // 4. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }
    try {
      const res = await axios.put(`${API}/${editId}`, {
        name: name.trim(),
        email: email.trim(),
      });

      setUsers(users.map((u) => (u.id === editId ? res.data : u)));
      handleClear();
    } catch (err) {
      console.error("Error updating user (PUT):", err);
    }
  };
  const handleUpdatePatch = async () => {
    const existing = users.find((u) => u.id === editId);
    const updates = {};

    if (name.trim() !== existing.name) {
      if (!/^[A-Za-z\s]{3,}$/.test(name.trim()))
        return alert("Valid letters-only name required (min 3 chars).");
      updates.name = name.trim();
    }

    if (email.trim() !== existing.email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
        return alert("Valid email required.");
      updates.email = email.trim();
    }

    // if (!Object.keys(updates).length) return alert("No changes made.");

    try {
      const res = await axios.patch(`${API}/${editId}`, updates);
      setUsers(users.map((u) => (u.id === editId ? res.data : u)));
      handleClear();
    } catch (err) {
      console.error("Error updating user (PATCH):", err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>CRUD App using Axios + JSON Server</h3>
      <hr />
      <div className="card mb-3 p-3">
        <h4>{editId ? "Edit User" : "Add New User"}</h4>

        <div className="mb-3">
          <lable className="form-label">Enter Name</lable>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <lable className="form-label">Enter Email</lable>
          <input
            type="email"
            className="form-control"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {editId ? (
          <>
            <button className="btn btn-primary" onClick={handleUpdatePut}>
              Update User(PUT)
            </button>
            <button className="btn btn-warning" onClick={handleUpdatePatch}>
              Update User(PATCH)
            </button>
            <button className="btn btn-danger" onClick={clearForm}>Clear Form</button>
          </>
        ) : (
          <button className="btn btn-primary" onClick={handleAdd}>
            {" "}
            Add User(Post)
          </button>
        )}
      </div>
      <hr />
      <table className="table table-bordered table-stripped table-primary">
        <thead className="table-dark">
          <tr>
            {/* <th>ID</th> */}
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id}>
                {/* <td>{u.id}</td> */}
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning m-2 "
                    onClick={() => handleEdit(u)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger m-2"
                    onClick={() => handleDelete(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr colSpan="4" className="text-center h4">
              <td>No users or Recors found</td>
            </tr>
          )}
        </tbody>
      </table>

      
    </div>
  );
};
export default AxiosCRUD;
