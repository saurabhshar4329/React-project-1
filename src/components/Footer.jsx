import React from "react";

export default function Footer() {
  const footer = {
    year: 2025,
    college: "Galgotias University",
    author: "Saurabh Sharma"
  };

  return (
    <footer className="footer">
      <p>© {footer.year} {footer.college}</p>
      <p>Created by {footer.author}</p>
    </footer>
  );
}
