import React, { useEffect, useState } from "react";

const UseEffectExample = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component Rendered...");
  });
  return (
    //   useEffect is React Hook used to perform side effects in functional components
    //Example: Api Call
    //Update Documentes
    //times
    //

    <div>
      <h1>No or without dependancy Arry</h1>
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
