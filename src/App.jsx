import React from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import StudentStats from "./components/StudentStats";
import SuccessStory from "./components/SuccessStory";

function App() {
  return (
    <div className="container">
      <div className="top-row">
        <CourseCard />
        <StudentStats />
      </div>
      <div className="bottom-row">
        <SuccessStory />
      </div>
    </div>
  );
}

export default App;
