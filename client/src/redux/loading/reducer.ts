import { LoadingActionTypes } from "./constants";

interface LoadingActionType {
  type: LoadingActionTypes.SET_LOADING_FALSE | LoadingActionTypes.SET_LOADING_TRUE;
};

interface stateType {
  loading: boolean,
};

const INIT_STATE: stateType = {
  loading: false,
};

const Loading = (state = INIT_STATE, action: LoadingActionType) => {
  switch (action.type) {
    case LoadingActionTypes.SET_LOADING_TRUE: {
      return { ...state, Loading: true };
    }
      
    case LoadingActionTypes.SET_LOADING_FALSE: {
      return { ...state, Loading: false };
    }
      
    default:
      return { ...state };
  }
};

export default Loading;