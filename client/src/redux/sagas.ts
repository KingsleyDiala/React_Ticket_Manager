import { all } from 'redux-saga/effects';

import authSaga from './auth/saga';
import layoutSaga from './layout/saga';
import studentSaga from './student/saga';
import ticketSaga from './ticket/saga';
// import loadingSaga from './loading/saga';


export default function* rootSaga() {
    yield all([authSaga(), layoutSaga(), studentSaga(), ticketSaga()]);
}
