import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getLearningPathwayData } from "../LearningPathwaySaga";
import StudentCard from "../../../components/common-components/StudentCard/StudentCard";
import Button from "../../../components/common-components/Button/Button";
import FeedbackBox from "../../../components/common-components/FeedbackBox/FeedbackBox";
import Card from "../../../components/common-components/Card/Card";
import "./Overall.scss";
import { componentKey } from "../LearningPathwaySlice";



const Overall = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { learningPathwayData, loading } = useSelector((state) => state[componentKey] || {});

  useEffect(() => {
    dispatch(getLearningPathwayData());
  }, [dispatch]);

  const handleSubjectClick = (subjectName) => {
    navigate(`/subject/${encodeURIComponent(subjectName)}`);
  };

  if (loading) {
    return (
      <div className="learning-pathway-overall">
        <div className="learning-pathway-overall__loading">Loading...</div>
      </div>
    );
  }

  if (!learningPathwayData) {
    return (
      <div className="learning-pathway-overall">
        <div className="learning-pathway-overall__error">No data available</div>
      </div>
    );
  }

  const { student, overall, subjects } = learningPathwayData;
  
  const feedbackItems = [
    {
      label: "Descriptive (Overall)",
      content: overall.descriptive,
      type: "descriptive",
    },
    {
      label: "Prescriptive (Overall)",
      content: overall.prescriptive,
      type: "prescriptive",
    },
  ];

  return (
    <div className="learning-pathway-overall">
      <div className="learning-pathway-overall__header">
        <h1 className="learning-pathway-overall__title">Student Personalised Learning Pathway</h1>
      </div>

      <div className="learning-pathway-overall__content">
        <div className="learning-pathway-overall__left">
          <StudentCard
            name={student.name}
            email={student.email}
            grade={student.grade}
          />

          <Card className="learning-pathway-overall__feedback-card">
            {feedbackItems.map((item, index) => (
              <FeedbackBox
                key={index}
                label={item.label}
                content={item.content}
                type={item.type}
              />
            ))}
          </Card>
        </div>

        <div className="learning-pathway-overall__right">
          <Card className="learning-pathway-overall__subjects-card">
            <h2 className="learning-pathway-overall__subjects-title">Subjects</h2>
            <div className="learning-pathway-overall__subjects-list">
              {subjects.map((subject) => (
                <Button
                  key={subject.name}
                  variant="subject"
                  onClick={() => handleSubjectClick(subject.name)}
                  className="learning-pathway-overall__subject-button"
                >
                  {subject.name}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Overall;

