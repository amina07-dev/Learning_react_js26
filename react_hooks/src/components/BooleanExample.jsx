import React, { useState } from "react";

const BooleanExample = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <>
      <div className="conatiner">
        <div className="row">
          <input
            type={showPassword ? "text" : "password"}
            className="form-control"
            value="admin123"
            readOnly
          />
          <button
            className="btn btn-warning m-2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>

          <hr />
          <h3>{liked ? "💖 Linked" : " 🖤 Dislike"}</h3>

          <button className="btn btn-danger" onClick={() => setLiked(!liked)}>
            {liked ? "Unlike" : "Like"}
          </button>
        </div>
      </div>
    </>
  );
};

export default BooleanExample;
