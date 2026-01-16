import { all, put, takeLatest, call } from "redux-saga/effects";
import store from "../../store/store";
import SchoolDataService from "../../services/SchoolDataService";
import { componentKey, setLearningPathwayData, setSubjectData, setLoading } from "./LearningPathwaySlice";
import { formatLearningPathwayData, formatSubjectDetailData } from "./LearningPathwayHelper";

export const getLearningPathwayData = () => {
  return {
    type: "LEARNING_PATHWAY/GET_LEARNING_PATHWAY_DATA",
  };
};

export const getSubjectData = (payload) => {
  return {
    type: "LEARNING_PATHWAY/GET_SUBJECT_DATA",
    payload,
  };
};

function* getLearningPathwayDataAsync() {
  try {
    yield put(setLoading(true));

    const response = yield call(SchoolDataService.getLearningPathwayData);
    const allData = response?.data || [];

    const formattedData = formatLearningPathwayData(allData);
    yield put(setLearningPathwayData(formattedData));
  } catch (error) {
    console.error("Error fetching learning pathway data:", error);
    yield put(setLearningPathwayData(null));
  } finally {
    yield put(setLoading(false));
  }
}

function* getSubjectDataAsync(action) {
  try {
    yield put(setLoading(true));

    const response = yield call(SchoolDataService.getLearningPathwayData);
    const allData = response?.data || [];

    const formattedData = formatSubjectDetailData(action.payload?.subject, allData);
    yield put(setSubjectData(formattedData));
  } catch (error) {
    console.error("Error fetching subject data:", error);
    yield put(setSubjectData(null));
  } finally {
    yield put(setLoading(false));
  }
}

function* rootSaga() {
  yield all([
    takeLatest(getLearningPathwayData().type, getLearningPathwayDataAsync),
    takeLatest(getSubjectData().type, getSubjectDataAsync),
  ]);
}

store.sagaManager.addSaga(componentKey, rootSaga);

