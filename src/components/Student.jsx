import React from "react";

export default function Student() {
  const student = {
    name: "Saurabh Sharma",
    course: "B.Tech",
    department: "CSE",
    university: "Galgotias University"
  };

  return (
    <div className="student">
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>University:</strong> {student.university}</p>
    </div>
  );
}
