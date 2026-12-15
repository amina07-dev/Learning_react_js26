import React, { useRef, useState } from "react";

const UncontrolledComponentState = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const mobilRef = useRef(null);
  const passwordRef = useRef(null);

  const [errors, setErrors] = useState({});
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const mobile = mobilRef.current.value;
    const password = passwordRef.current.value;

    let newErrors = {};

    //Validation
    //name
    if (!name.trim()) {
      newErrors.name = "Name is Required";
    } else if (name.trim().length < 4) {
      newErrors.name = "Name at least $ Character";
    }
    //email
    if (!email.trim()) {
      newErrors.email = "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Enter Valid Email";
    }
    //Mobile
    if (!mobile.trim()) {
      newErrors.mobile = "Mobile Number is Required";
    } else if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = "Enter Valid 10 digit";
    }
    //password
    if (password.length < 6) {
      newErrors.password = "Password is Required";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully");
      console.log({
        name,
        email,
        mobile,
        password,
      });
      //clear input fields
      nameRef.current.value = "";
      emailRef.current.value = "";
      mobilRef.current.value = "";
      passwordRef.current.value = "";
    }
  };

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md p-4 m-5 border border-primary">
                      <form onSubmit={handleSubmit}>
                          <h1>Registration Form</h1>
              <label className="mb-2">Enter Name</label>
              <input type="text" ref={nameRef} className="form-control" />
              <span className="text-danger">{errors.name}</span>
              <br />

              <label className="mb-2">Enter Email</label>
              <input type="text" ref={emailRef} className="form-control" />
              <span className="text-danger">{errors.email}</span>

              <br />

              <label className="mb-2">Enter Mobile</label>
              <input type="text" ref={mobilRef} className="form-control" />
              <span className="text-danger">{errors.mobile}</span>
              <br />
              <label className="mb-2">Enter Password</label>
              <input
                type="password"
                ref={passwordRef}
                className="form-control"
              />
              <span className="text-danger">{errors.password}</span>
              <br />

              <button type="submit" className="btn btn-success">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UncontrolledComponentState;
