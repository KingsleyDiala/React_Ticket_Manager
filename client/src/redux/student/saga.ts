import { all, fork, put, call, takeEvery } from 'redux-saga/effects';
import { SagaIterator } from 'redux-saga';

// apiCore
// import { APICore } from '../../helpers/api/apiCore';

// helpers
import { getAllRecords } from "../../helpers/api/students";

// actions
import { studentsApiResponseSuccess, studentApiResponseError } from './actions';

// const
import { StudentActionTypes } from './constants';

// type StudentData = {
//   payload: {};
//   type: string;
// };


// Get the data
function* getStudents(): SagaIterator {
  try {
    const response = yield call(getAllRecords);
    
    yield put(studentsApiResponseSuccess(StudentActionTypes.GET_STUDENTS, response.data));
  } catch (error: any) {
    yield put(
      studentApiResponseError(StudentActionTypes.GET_STUDENTS, error.message));
    console.log(error);
  }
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