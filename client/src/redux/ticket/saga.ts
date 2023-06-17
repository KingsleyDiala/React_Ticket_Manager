import { fork, all, put, takeEvery, call } from "redux-saga/effects";
import { SagaIterator } from "redux-saga";


// Actions
import { ticketsApiResponseSuccess, ticketsApiResponseError } from "./actions";
import { notLoading, loading } from "../actions";
// api helper function
import { getAllRecords } from "../../helpers/api/tickets";
import { TicketActionTypes } from "./constant";



function* getTickets(): SagaIterator {

  try {
    // Set loading true
    yield put(loading());
    
    const response = yield call(getAllRecords);
    // put response in state
    yield put(ticketsApiResponseSuccess(TicketActionTypes.GET_TICKETS, response.data))

    // Set loading to false
    yield put(notLoading())

  } catch (error: any) {
    yield put(ticketsApiResponseError(TicketActionTypes.GET_TICKETS, error.message));
    console.log(error);
  }
}

// Watcher functions
function* getTicketsWatcher() {
  yield takeEvery(TicketActionTypes.GET_TICKETS, getTickets);
}

// Combine Watcher Saga
function* ticketSaga() {
  yield all([
    fork(getTicketsWatcher)
  ]);
};

export default ticketSaga;