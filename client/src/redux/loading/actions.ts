import { LoadingActionTypes } from "./constants";

export type loadingActionReturnType = {
  type: LoadingActionTypes.SET_LOADING_FALSE | LoadingActionTypes.SET_LOADING_TRUE;
};

// Set Loading true
export const loading = () => ({
  type: LoadingActionTypes.SET_LOADING_TRUE,
});

// Set Loading false
export const notLoading = () => ({
  type: LoadingActionTypes.SET_LOADING_FALSE,
});