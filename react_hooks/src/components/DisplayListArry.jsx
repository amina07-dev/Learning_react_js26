import React, { useState } from "react";

const DisplayListArry = () => {
  const [items, setItems] = useState(["Html", "Css"]);
  const addItem = () => {
    setItems([...items, "React", "JS", "Bootstrp"]);
  };
  const deleteItem = (index) => {
    setItems(items.filter((items, i) => i !== index));
  };
  return (
    <>
      <div className="container">
        <h1>Technologies</h1>
        {items.map((items, index) => (
          <div>
            <p key={index}>{items}</p>
          </div>
        ))}
        <button className="btn btn-danger" onClick={() => deleteItem(index)}>
          Delete
        </button>

        <button className="btn btn-success" onClick={addItem}>
          Add tech
        </button>
      </div>
    </>
  );
};

export default DisplayListArry;
