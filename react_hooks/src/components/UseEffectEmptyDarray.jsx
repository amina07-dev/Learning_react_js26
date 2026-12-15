import React, { useEffect, useState } from "react";

const UseEffectExample = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Rendered...");
  },[]);
  return (
 
    <div>
      <h1>Empty dependancy Arry</h1>
      <div className="container">
        <h3>Count : {count}</h3>
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Increment
        </button>
      </div>
    </div>
  );
};

export default UseEffectExample;
