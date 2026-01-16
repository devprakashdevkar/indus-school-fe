import React from "react";
import "./FeedbackBox.scss";

const FeedbackBox = ({ label, content, type = "descriptive" }) => {
  return (
    <div className="learning-pathway-feedback-box">
      <div className={`learning-pathway-feedback-box__label learning-pathway-feedback-box__label--${type}`}>
        {label}
      </div>
      <div className="learning-pathway-feedback-box__content">
        {content || "No feedback available"}
      </div>
    </div>
  );
};

export default FeedbackBox;

