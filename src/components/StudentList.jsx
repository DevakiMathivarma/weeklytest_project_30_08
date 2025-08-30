import React from "react";
import StudentCard from "./StudentCard";


function StudentList() {
  const students = [
    {
      name: "Alice Johnson",
      age: 22,
      course: "Computer Science",
      isGraduated: true,
      skills: ["JavaScript", "React", "Node.js"],
      photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Bob Smith",
      age: 20,
      course: "Mechanical Engineering",
      isGraduated: false,
      skills: ["CAD", "Matlab", "C++"],
      photo: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
      name: "Charlie Brown",
      age: 23,
      course: "Electrical Engineering",
      isGraduated: true,
      skills: ["Python", "Machine Learning", "TensorFlow"],
      photo: "https://randomuser.me/api/portraits/men/47.jpg"
    }
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎓 Student Profiles</h1>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
