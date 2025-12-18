import React from "react";

import Header from "./components/Header.jsx";
import Student from "./components/Student.jsx";
import Teacher from "./components/Teacher.jsx";
import Footer from "./components/Footer.jsx"; 
import './app.css';



function App() {
  return (
    <div className="app">
      <Header />
      <h1>App Components</h1>
      <Student />
      <Teacher />
      <Footer />
    </div>
  );
}

export default App;
