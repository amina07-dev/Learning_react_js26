import React from "react";

const ConditionalStatment = () => {
  function Admin() {
    return <h2>Admin Panel</h2>;
  }
  function User() {
    return <h2>User Panel</h2>;
  }
  const isAdminorUser = false;
  const isAdmin = true;
  const marks = 35;
  return (
    <div>
      <h1>Conditional Statement Statement Example</h1>
      <h2>SHow Only if condition is true(&& Operator)</h2>

      {isAdmin && <p>Welcome Admin</p>}

      <div>
        <h3>Render Diff component Bsed on Condition</h3>
        {isAdminorUser ? <Admin /> : <User />}
          </div>
          <div >
              <h3 style={{
                  color: marks >= 35 ? "green" : "red",
                  font:"30px"
              }}>{ marks>=35?"Pass":"Fail"}</h3>
          </div>
    </div>
  );
};

export default ConditionalStatment;
