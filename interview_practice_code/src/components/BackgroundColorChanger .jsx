import React, { useState } from "react";

const BackgroundColorChanger = () => {
  const [bgColor, setBgColor] = useState("bg-light text-dark");
  return (
    <>
      <div className={`container-fluid min-vh-100 p-4 ${bgColor}`}>
        <h3>Background Color Changer</h3>
        <div className="d-flex gap-2 mt-3">
          <button
            className="btn btn-danger"
            onClick={() => setBgColor("bg-danger text-white")}
          >
            Red
          </button>
          <button
            className="btn btn-success"
            onClick={() => setBgColor("bg-success text-white")}
          >
            Green
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setBgColor("bg-primary text-white")}
          >
            Blue
          </button>
        </div>
      </div>
    </>
  );
};

export default BackgroundColorChanger;
