import React, { useState } from "react";

const ControlledComponentState = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [error, setErrors] = useState({});

  //Hnadel Input Changes
  const handlechange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  //form validate
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is Required";
    } else if (formData.name.trim().length < 5) {
      newErrors.name = "Name is at least 4 Character";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile is Required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter Valid 10 digit Number";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is Required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 character";
    }
    return newErrors;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
      const validationErrors = validate();
      
      setErrors(validationErrors);
      
    //its check wheater the validation error object is empty,if its empty 
    if (Object.keys(validationErrors).length === 0) {
      alert("Form Submitted Successfully");

      console.log("Form Data", formData);

      setFormData({
        name: "",
        email: "",
        mobile: "",
        password: "",
      });
    }
  };
  return (
    <div>
      <div className="contai=ner border ">
        <h1>Controlled Component</h1>
        <div className="row col-md-4 ">
          <form
            className="border border-danger p-4 m-5"
            onSubmit={handleSubmit}
          >
            <label className="mb-3">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name} //React controls input value through
              onChange={handlechange}
            />
            <span className="text-danger">{error.name}</span>
            <br />
            <label className="mb-3"> Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handlechange}
            />
            <span className="text-danger">{error.email}</span>
            <br />
            <label className="mb-3">Mobile Number</label>
            <input
              type="text"
              name="mobile"
              className="form-control"
              value={formData.mobile}
              onChange={handlechange}
            />
            <span className="text-danger">{error.mobile}</span>
            <br />
            <label className="mb-3">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handlechange}
            />
            <span className="text-danger">{error.password}</span>
            <br />
            <button className="btn btn-danger " type="submit">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ControlledComponentState;
