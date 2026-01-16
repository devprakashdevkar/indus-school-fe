import { Navigate } from "react-router-dom";
import { MAIN_PATHS } from "./constant";
import Overall from "../pages/LearningPathway/Overall/Overall";
import SubjectDetail from "../pages/LearningPathway/SubjectDetail/SubjectDetail";

const AppRoutes = [
  {
    path: MAIN_PATHS.ROOT,
    component: <Navigate to={MAIN_PATHS.LEARNING_PATHWAY} />,
  },
  {
    path: MAIN_PATHS.LEARNING_PATHWAY,
    component: <Overall />,
  },
  {
    path: MAIN_PATHS.SUBJECT_DETAIL,
    component: <SubjectDetail />,
  },
];

export default AppRoutes;

