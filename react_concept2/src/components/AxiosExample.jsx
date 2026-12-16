import axios from "axios";
import React, { useEffect, useState } from "react";

//Axios- Axios is a Javascript library used to make HTTP request from the frontend to backend Server.It helps us send and receive data from APIs.

//Commly Axios Use
//.fetch data from backend
//.send data to backend
//.update existing records
// .delete records
//.handle API responces and errors

// HTTP Methods Axios
// GET, POST, PUT, PATCH, DELETE
// GET - Read Data
// POST - Insert or Send data
// PUT - Update Complete Data or records
// PATCH - Update  Partial Records
// DELETE - DELETE Data

const AxiosExample = () => {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((responce) => {
        setUsers(responce.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((responce) => {
        setPosts(responce.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="container">
      <h1>List of Users</h1>
      <div className="row">
        {users.map((user) => (
          <div
            className="card border border-primary p-3 col-md-4 m-3"
            key={user.id}
          >
            <h3>Name : {user.name}</h3>
            <h4>Email : {user.email}</h4>
            <h3>Phone : {user.phone}</h3>
            <h3>Website : {user.website}</h3>
          </div>
        ))}
      </div>
      <hr />
      <h1>List of Post</h1>
      <div className="row">
        {posts.map((post) => (
          <div
            className="card border border-primary p-3 col-md-4 m-3"
            key={post.id}
          >
            <h3>Id : {post.id}</h3>
            <h3>Title : {post.title}</h3>
            <h4>Body : {post.body}</h4>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default AxiosExample;
