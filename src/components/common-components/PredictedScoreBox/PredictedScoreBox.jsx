import React from "react";
import "./PredictedScoreBox.scss";

const PredictedScoreBox = ({ score, label = "Predicted (where I will be if I continue at this rate)" }) => {
  const roundedScore = score !== null && score !== undefined ? Math.ceil(score) : null;
  
  return (
    <div className="learning-pathway-predicted-score">
      <div className="learning-pathway-predicted-score__label">{label}</div>
      <div className="learning-pathway-predicted-score__value">
        {roundedScore !== null ? `${roundedScore}%` : "N/A"}
      </div>
    </div>
  );
};

export default PredictedScoreBox;

