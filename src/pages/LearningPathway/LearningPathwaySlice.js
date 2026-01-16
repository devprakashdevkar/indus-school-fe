import store from "../../store/store";

export const componentKey = "LEARNING_PATHWAY";

const { actions } = store.reducerManager.add({
  key: componentKey,
  addedReducers: {
    setLearningPathwayData: (state, action) => {
      state.learningPathwayData = action.payload;
    },
    setSubjectData: (state, action) => {
      state.subjectData = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  initialReducerState: {
    learningPathwayData: null,
    subjectData: null,
    loading: false,
  },
});

export const { setLearningPathwayData, setSubjectData, setLoading } = actions;

