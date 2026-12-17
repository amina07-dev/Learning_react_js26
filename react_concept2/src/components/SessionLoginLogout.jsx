import React, { useEffect, useState } from "react";

const SessionLoginLogout = () => {
  const [user, setUser] = useState("");
  const [timeLeft, setTimeLeft] = useState(120); //2 min= 120seconds

  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    const savedTime = sessionStorage.getItem("time");

    if (savedUser && savedTime) {
      setUser(savedUser);
      setTimeLeft(Number(savedTime));
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    if (timeLeft === 0) {
      logout(); //auto logout
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        sessionStorage.setItem("time", prev - 1);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [user, timeLeft]);

  const login = () => {
    if (!user) return alert("Enter Name");

    sessionStorage.setItem("user", user);
    sessionStorage.setItem("time", 120);

    setTimeLeft(120);
  };
  const logout = () => {
    sessionStorage.clear();
    setUser("");
    setTimeLeft(120);
    alert("session expired ");
  };

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h4>Auto Logout using Session Storage</h4>
            <div className="card">
              {!sessionStorage.getItem("user") ? (
                <>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter name"
                    onChange={(e) => setUser(e.target.value)}
                  />
                  <button className="btn btn-warning" onClick={login}>
                    Login
                  </button>
                </>
              ) : (
                <>
                  <h1>Welcome{sessionStorage.getItem("user")}</h1>
                  <h3 className="text-danger">Auto Logout:{timeLeft}</h3>
                  <button className="btn btn-danger" onClick={logout}>
                    LogOut Now
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionLoginLogout;
