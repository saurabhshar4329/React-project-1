import React from "react";

export default function Header() {
  const header = {
    title: "Student Management System",
    subtitle: "React Components Demo"
  };

  return (
    <header className="header">
      <h1>{header.title}</h1>
      <p>{header.subtitle}</p>
      <a href="form.html">Regestration Form </a>
    </header>
  );
}
