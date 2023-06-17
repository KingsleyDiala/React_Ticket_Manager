import { StudentActionTypes } from "./constants";
import { StudentsData } from "./actions";
import { useDispatch } from "react-redux";
import { loading, notLoading } from "../loading/actions";

const INIT_STATE = {
  students: [],
  loading: false,
};

type StudentsActionType = {
  type:
    | StudentActionTypes.API_RESPONSE_ERROR
    | StudentActionTypes.API_RESPONSE_SUCCESS
    | StudentActionTypes.DELETE_STUDENT
    | StudentActionTypes.GET_STUDENTS
    | StudentActionTypes.GET_STUDENT
    | StudentActionTypes.REGISTER_STUDENT
  | StudentActionTypes.UPDATE_STUDENT
  payload: {
    actionType?: string;
    data?: StudentsData | {};
    error: string
  }
};

type StateType = {
  students?: StudentsData | [] | {};
  loading?: boolean;
  value?: boolean;
};


const Students = (state: StateType = INIT_STATE, action: StudentsActionType): any => {
  const dispatch = useDispatch();

  switch (action.type) {
    case StudentActionTypes.API_RESPONSE_SUCCESS: {
      switch (action.payload.actionType) {
        case StudentActionTypes.GET_STUDENTS: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.data,
            loading: false,
          };
        }

        case StudentActionTypes.UPDATE_STUDENT: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.data,
            loading: false,
          };
        }

        case StudentActionTypes.REGISTER_STUDENT: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.data,
            loading: false,
          };
        }

        default:
          return { ...state };
      }
    }

    case StudentActionTypes.API_RESPONSE_ERROR: {
      switch (action.payload.actionType) {
        case StudentActionTypes.GET_STUDENTS: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          };
        }

        case StudentActionTypes.UPDATE_STUDENT: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          };
        }

        case StudentActionTypes.REGISTER_STUDENT: {
          dispatch(notLoading());
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }
    }

    case StudentActionTypes.GET_STUDENTS: {
      dispatch(loading());
      return { ...state, loading: true };
    }

    case StudentActionTypes.UPDATE_STUDENT: {
      dispatch(loading());
      return { ...state, loading: true };
    }

    case StudentActionTypes.DELETE_STUDENT: {
      dispatch(loading());
      return { ...state, loading: true };
    }

    case StudentActionTypes.REGISTER_STUDENT: {
      dispatch(loading());
      return { ...state, loading: true };
    }

    default:
      return { ...state };
  }
}
export default Students;