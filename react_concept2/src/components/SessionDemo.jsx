import React, { useState } from "react";
import { useEffect } from "react";

const SessionDemo = () => {
  const [name, setName] = useState("");

  //Loads data from session storage when page loads
  useEffect(() => {
    const savedName = sessionStorage.getItem("student");
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const saveName = () => {
    if (!name) return alert("Enter valid student name");
    sessionStorage.setItem("student", name);
    alert("saved in Session Storage");
  };

  const clearName = () => {
    sessionStorage.removeItem("student");
    setName("");
  };
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={saveName} className="btn btn-success m-2">
            Save
          </button>
          <button onClick={clearName} className="btn btn-danger m-2">
            Clear
          </button>
          <hr />
          <h3 className="mt-4">Studnet Name : {name}</h3>

          <p>Refresh Page - Data Stays</p>
          <p>Close Tab - Data deleted </p>
        </div>
      </div>
    </div>
  );
};

export default SessionDemo;
