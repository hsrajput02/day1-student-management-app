import React, { useState } from "react";

function StudentForm({ registerLearner }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = () => {
    if (!name || !age || !course) {
      alert("Please fill all fields");
      return;
    }
    if(age <= 18) {
      alert("Age must be greater than 18");
      return;
    }

    const newStudent = {
      name,
      age: Number(age),
      course
    };

    registerLearner(newStudent);

    // clear inputs
    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <div className="studentForm">
      <h2>Register New Student</h2>
    <div className="input-group">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
        <button onClick={handleSubmit}>Add</button>
    </div>
      
    </div>
  );
}

export default StudentForm;