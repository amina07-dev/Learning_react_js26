import React, { useState } from "react";

const StudentDetails = () => {
  const [student, setStudent] = useState({
    name: "sara",
    age: 25,
    city: "Nashik",
      course: "React",
    salary:50000,
  });
  const updateStudent = () => {
    setStudent((prevSalary)=>({
      ...prevSalary,
      salary: prevSalary.salary+5000,
    }));
  };
  return (
    <>
      <div>
        <container>
          <h3>{student.name}</h3>
          <h3>{student.age}</h3>
          <h3>{student.city}</h3>
                  <h3>{student.course}</h3>
                  <h3>{student.salary}</h3>
          <button className="btn btn-primary" onClick={updateStudent}>
            Update Age
                  </button>
            
        </container>
      </div>
    </>
  );
};

export default StudentDetails;
