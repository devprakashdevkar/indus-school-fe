import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getSubjectData, getLearningPathwayData } from "../LearningPathwaySaga";
import { MAIN_PATHS } from "../../../routes/constant";
import Card from "../../../components/common-components/Card/Card";
import ScoreTile from "../../../components/common-components/ScoreTile/ScoreTile";
import PredictedScoreBox from "../../../components/common-components/PredictedScoreBox/PredictedScoreBox";
import FeedbackBox from "../../../components/common-components/FeedbackBox/FeedbackBox";
import ProgressChart from "../../../components/common-components/ProgressChart/ProgressChart";
import Button from "../../../components/common-components/Button/Button";
import "./SubjectDetail.scss";
import { componentKey } from "../LearningPathwaySlice";

const SubjectDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { subjectName } = useParams();
  const { subjectData, loading } = useSelector(
    (state) => state[componentKey] || {}
  );

  useEffect(() => {
    dispatch(getLearningPathwayData());
    if (subjectName) {
      dispatch(getSubjectData({ subject: subjectName }));
    }
  }, [dispatch, subjectName]);

  if (loading) {
    return (
      <div className="learning-pathway-subject-detail">
        <div className="learning-pathway-subject-detail__loading">Loading...</div>
      </div>
    );
  }

  if (!subjectData) {
    return (
      <div className="learning-pathway-subject-detail">
        <div className="learning-pathway-subject-detail__error">Subject data not found</div>
      </div>
    );
  }


  const handleGoBack = () => {
    navigate(MAIN_PATHS.LEARNING_PATHWAY);
  };

  return (
    <div className="learning-pathway-subject-detail">
      <div className="learning-pathway-subject-detail__header">
        <h1 className="learning-pathway-subject-detail__title">
          Student Personalised Learning Pathway
        </h1>
        <div className="learning-pathway-subject-detail__buttons-row">
          <Button
            variant="secondary"
            onClick={handleGoBack}
            className="learning-pathway-subject-detail__back-button"
          >
            Go Back
          </Button>
          <Button
            variant="primary"
            className="learning-pathway-subject-detail__subject-button"
          >
            {subjectData.name}
          </Button>
        </div>
      </div>

      <div className="learning-pathway-subject-detail__content">
        <div className="learning-pathway-subject-detail__left">
          <Card className="learning-pathway-subject-detail__scores-card">
            <h2 className="learning-pathway-subject-detail__section-title">Academic Scores</h2>
            <div className="learning-pathway-subject-detail__scores-grid">
              <ScoreTile
                label="EOL (Daily)"
                tasks={subjectData.eol.count}
                score={subjectData.eol.average}
                percentage={subjectData.eol.percentage}
              />
              <ScoreTile
                label="FA (twice a month)"
                tasks={subjectData.fa.count}
                score={null}
                percentage={subjectData.fa.percentage}
              />
              <ScoreTile
                label="SA (twice a year)"
                tasks={subjectData.sa.count}
                score={null}
                percentage={subjectData.sa.percentage}
              />
              <PredictedScoreBox score={subjectData.predictedScore} />
            </div>
          </Card>

          <Card className="learning-pathway-subject-detail__feedback-card">
            <h2 className="learning-pathway-subject-detail__section-title">Smart Analysis</h2>
            <FeedbackBox
              label={`Descriptive (${subjectData.name})`}
              content={subjectData.descriptive}
              type="descriptive"
            />
            <FeedbackBox
              label={`Prescriptive (${subjectData.name})`}
              content={subjectData.prescriptive}
              type="prescriptive"
            />
          </Card>
        </div>

        <div className="learning-pathway-subject-detail__right">
          <ProgressChart
            currentScore={subjectData.currentScore}
            predictedScore={subjectData.predictedScore}
            gradeThreshold={80}
          />
        </div>
      </div>
    </div>
  );
};

export default SubjectDetail;

