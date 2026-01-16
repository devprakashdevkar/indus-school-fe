import React from "react";
import "./Card.scss";

const Card = ({ children, className = "", id = "" }) => {
  return (
    <div id={id} className={`learning-pathway-card ${className}`}>
      {children}
    </div>
  );
};

export default Card;

