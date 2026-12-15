import React, { useState } from "react";

const BooleanLightDarkMode = () => {
  const [dark, setDark] = useState(false);

  return (
    <>
      <div className={`container p-3 mt-5 ${dark ? "bg-dark text-white " : "bg-light text-dark"}`}>
              <h3>{dark ? "Dark Mode" : "Light Mode"}</h3>
              <button className="btn btn-primary" onClick={()=>setDark(!dark)}>Change Theme</button>
      </div>
    </>
  );
};

export default BooleanLightDarkMode;
