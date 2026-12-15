import React, { useState } from "react";

const StringExample = () => {
    const [name, setName] = useState("Amina");
    const [city, setCity] = useState("Nashik");
  return (
    <>
      <div className="container">
        <div className="row">
          <h2>Change Name</h2>
          <h4>Hello, {name}</h4>

          <button className="btn btn-primary" onClick={() => setName("Sara")}>
            Change Name
          </button>
              </div>
              
                <div className="row">
          <h2>Change city</h2>
          <h4>Hello, {city}</h4>

          <button className="btn btn-primary m-2" onClick={() => setCity("Mumbai")}>
            Change city
          </button>
        </div>
      </div>
    </>
  );
};

export default StringExample;
