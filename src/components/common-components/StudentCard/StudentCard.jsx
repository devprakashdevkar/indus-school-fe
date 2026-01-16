import React from "react";
import Avatar from "../Avatar/Avatar";
import "./StudentCard.scss";

const StudentCard = ({ name, email, grade, profileImage }) => {
  return (
    <div className="learning-pathway-student-card">
      <div className="learning-pathway-student-card__image">
        <Avatar
          url={profileImage}
          name={name}
          width={80}
          height={80}
          customClass="learning-pathway-student-card__avatar"
        />
      </div>
      <div className="learning-pathway-student-card__info">
        <div className="learning-pathway-student-card__name">Name: {name}</div>
        <div className="learning-pathway-student-card__email">{email}</div>
        <div className="learning-pathway-student-card__grade">Grade: {grade}</div>
      </div>
    </div>
  );
};

export default StudentCard;

