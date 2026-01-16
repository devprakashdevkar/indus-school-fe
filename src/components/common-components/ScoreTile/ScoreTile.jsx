import React from "react";
import "./ScoreTile.scss";

const ScoreTile = ({ label, tasks, score, percentage }) => {
  return (
    <div className="learning-pathway-score-tile">
      <div className="learning-pathway-score-tile__label">{label}</div>
      <div className="learning-pathway-score-tile__content">
        <div className="learning-pathway-score-tile__tasks">
          <span className="learning-pathway-score-tile__tasks-label">Tasks</span>
          <span className="learning-pathway-score-tile__tasks-value">{tasks || 0}</span>
        </div>
        <div className="learning-pathway-score-tile__score">
          <span className="learning-pathway-score-tile__score-label">Score</span>
          <span className="learning-pathway-score-tile__score-value">
            {score !== null && score !== undefined ? score.toFixed(1) : "0.0"}
          </span>
        </div>
        {percentage !== null && percentage !== undefined && (
          <div className="learning-pathway-score-tile__percentage">
            {percentage}%
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreTile;

