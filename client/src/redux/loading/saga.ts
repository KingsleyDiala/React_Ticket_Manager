import { fork, all, takeLatest, put } from "redux-saga/effects";
import { LoadingActionTypes } from "./constants";
// Actions
import { notLoading, loading } from "./actions";


function* isLoading() {
  yield put(loading());
};


function* isNotLoading() {
  yield put(notLoading());
};


// Watcher Functions
export function* watchIsLoading() {
  yield takeLatest(LoadingActionTypes.SET_LOADING_TRUE, isLoading);
}

export function* watchIsNotLoading() {
  yield takeLatest(LoadingActionTypes.SET_LOADING_FALSE, isNotLoading)
}


// Combining loading watchers
function* loadingSaga() {
  yield all([fork(watchIsLoading), fork(watchIsNotLoading)]);
};

export default loadingSaga;