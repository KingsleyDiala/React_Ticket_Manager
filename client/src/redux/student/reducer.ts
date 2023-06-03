import { StudentActionTypes } from "./constants";
import { StudentsData } from "./actions";

const INIT_STATE = {
  students: {},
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
    | StudentActionTypes.UPDATE_STUDENT;
  payload: {
    actionType?: string;
    data?: StudentsData | {};
    error: string
  }
};

type StateType = {
  students?: StudentsData | {} | [];
  loading?: boolean;
  value?: boolean;
};


const Students = (state: StateType, action: StudentsActionType): any => {
  switch (action.type) {
    case StudentActionTypes.API_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case StudentActionTypes.GET_STUDENTS: {
          return {
            ...state,
            Students: action.payload.data,
            loading: false,
          }
        }
        
        case  StudentActionTypes.UPDATE_STUDENT: {
            return {
              ...state,
              students: action.payload.data,
              loading: false,
            }
        }
          
        case StudentActionTypes.REGISTER_STUDENT: {
          return {
            ...state,
            students: action.payload.data,
            loading: false
          }
        };
        
        default: return { ...state };
      }

    case StudentActionTypes.API_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case StudentActionTypes.GET_STUDENTS: {
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          }
        }
        
        case StudentActionTypes.UPDATE_STUDENT: {
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          }
        }
          
        case StudentActionTypes.REGISTER_STUDENT: {
          return {
            ...state,
            students: action.payload.error,
            loading: false,
          }
        }
        
        default: return { ...state };
      }

    case StudentActionTypes.GET_STUDENTS: {
      return { ...state, loading: true };
    }
    
    case StudentActionTypes.UPDATE_STUDENT: {
      return { ...state, loading: true };
    }
      
    case StudentActionTypes.DELETE_STUDENT: {
      return { ...state, loading: true };
    }
      
    case StudentActionTypes.REGISTER_STUDENT: {
      return { ...state, loading: true };
    }
      
    default: return { ...state };
  }
}
export default Students;