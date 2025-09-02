import React from "react";
import "../App.css";

const CourseCard = () => {
  return (
    <div className="card">
      <div className="card-header">
        <img
          className="card-image"
          src="https://www.creativeitinstitute.com/images/course/course_1665409737.jpg"
          alt="Professional Graphic Design"
        />
      </div>

      <div className="card-body">
        <p className="course-tag">All Course</p>
        <h3 className="course-title">Professional Graphic Design</h3>

        <div className="review">
          <span className="stars">★★★★★</span>
          <span>14,400 Reviews</span> • <span>18,000 Students</span>
        </div>
      </div>

      <div className="card-footer">
        <p className="price">Course Fee: 50,000 BDT</p>
        <button className="discount-btn">Click for discount</button>
      </div>
    </div>
  );
};

export default CourseCard;
