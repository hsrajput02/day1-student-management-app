import React from "react";

function StudentList({ students, removeLearner }) {
  return (
    <div className="studentList">
      <h2>Registered Student List</h2>

      <p className="student-item header" style={{ fontWeight: "bold", background: "#e0e0e0" ,padding: "10px"}}>
        <span>S.No</span> <span>Name</span> <span>Age</span> <span>Course</span> <span>Action</span>
      </p>
      {students.map((s, index) => (
        <p key={index} className="student-item">
          <span>{index + 1}.</span> <span>{s.name}</span> <span>{s.age}</span>  <span>{s.course}</span>
          <button onClick={() => removeLearner(index)}>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}

export default StudentList;