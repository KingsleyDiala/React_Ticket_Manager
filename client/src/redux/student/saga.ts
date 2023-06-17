import { all, fork, put, call, takeEvery } from 'redux-saga/effects';
import { SagaIterator } from 'redux-saga';

// helpers
import { getAllRecords } from "../../helpers/api/students";

// actions
import { studentsApiResponseSuccess, studentApiResponseError } from './actions';
import { notLoading, loading } from '../actions';

// const
import { StudentActionTypes } from './constants';

// type StudentData = {
//   payload: {};
//   type: string;
// };


// Get the data
function* getStudents(): SagaIterator {
  // Set loading true
  yield put(loading());
  try {
    const response = yield call(getAllRecords);

    yield put(
      studentsApiResponseSuccess(StudentActionTypes.GET_STUDENTS, response.data)
    );
  } catch (error: any) {
    yield put(
      studentApiResponseError(StudentActionTypes.GET_STUDENTS, error.message)
    );
    console.log(error);
  }
  // Set loading false
  yield put(notLoading());
};


// Watcher functions
export function* watchGetStudents() {
  yield takeEvery(StudentActionTypes.GET_STUDENTS, getStudents);
};


// Combine all watcher functions into one saga array
function* studentSaga() {
  yield all([
    fork(watchGetStudents),
  ])
};

export default studentSaga;