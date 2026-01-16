import store from "../store/store";

export const componentKey = "APP_ROUTES";

const { actions } = store.reducerManager.add({
  key: componentKey,
  addedReducers: {
    setIsRefreshing: (state, action) => {
      state.isRefreshing = action.payload;
    },
  },
  initialReducerState: {
    isRefreshing: false,
  },
});

export const {
  setIsRefreshing,
} = actions;

