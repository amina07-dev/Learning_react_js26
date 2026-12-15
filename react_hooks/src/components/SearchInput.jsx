import React, { useState } from "react";

const SearchInput = () => {
  const [search, setSearch] = useState("");
  const student = ["Amina", "Neha", "Sonal", "Samrudhi", "Pranali"];
  const filtered = student.filter((student) =>
    student.toLowerCase().includes(search.toLocaleLowerCase()),
  );
  return (
    <div className="container">
      <input
        className="form-control"
        placeholder="Search Student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.map((student, index) => (
        <p key={index}>{student}</p>
      ))}
    </div>
  );
};

export default SearchInput;
