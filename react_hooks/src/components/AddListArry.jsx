import React, { useState } from "react";

const AddListArry = () => {
  const [items, setItems] = useState("Html", "CSS");
  
  
    return (
    <>
      <div>
        <div className="container">
          <h1>Technolgies</h1>
          {items.localeCompare((item, index) => (
            <p key={index}>{item}</p>
          ))}
                  
                  <button className="btn btn-success " onClick={addItem}>
                      AddTechnologies
                  </button>
        </div>
      </div>
    </>
  );
};

export default AddListArry;
