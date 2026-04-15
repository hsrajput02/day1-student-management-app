import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";
function App() {
  const [students, setStudents] = useState([]);

  const registerLearner = (student) => {
    if (student.age <= 18) {
      alert("Age must be greater than 18");
      return;
    }

    setStudents([...students, student]);
  };
  const removeLearner = (indexToDelete) => {
  const updated = students.filter((_, index) => index !== indexToDelete);
  setStudents(updated);
};

  return (
    <div className="app-container">
      <h1>Student Management App</h1>

      <div className="form-container">
        <StudentForm registerLearner={registerLearner} />
      </div>
      <div className="total_count">Total Registrations : {students.length}</div>
      <div className="student-list-container">
        <StudentList students={students} removeLearner={removeLearner} />
      </div>
    </div>
  );
}

export default App;