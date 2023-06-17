import { TicketActionTypes } from "./constant";
import { TicketDataType } from "./actions";
import { notLoading, loading } from "../loading/actions";
import { useDispatch } from "react-redux";

const INIT_STATE = {
  tickets: [],
};

interface TicketActionType {
  type:
    | TicketActionTypes.API_RESPONSE_ERROR
    | TicketActionTypes.API_RESPONSE_SUCCESS
    | TicketActionTypes.DELETE_TICKET
    | TicketActionTypes.GET_TICKETS
    | TicketActionTypes.GET_TICKET
    | TicketActionTypes.REGISTER_TICKET
    | TicketActionTypes.UPDATE_TICKET;
  payload?: {
    actionType?: string;
    data?: TicketDataType[] | TicketDataType | {} | [];
    error?: string;
  };
}

interface stateType {
  tickets: any;
}

const Tickets = (
  state: stateType = INIT_STATE,
  action: TicketActionType
): any => {
  const dispatch = useDispatch();

  switch (action.type) {
    case TicketActionTypes.API_RESPONSE_SUCCESS:
      switch (action.payload?.actionType) {
        case TicketActionTypes.GET_TICKETS: {
          dispatch(notLoading());
          return {
            ...state,
            tickets: action.payload.data,
          };
        }

        case TicketActionTypes.UPDATE_TICKET: {
          const ticket: TicketDataType | any = action.payload.data;
          dispatch(notLoading());

          return {
            ...state,
            tickets: { ...state.tickets, ...ticket },
          };
        }

        case TicketActionTypes.DELETE_TICKET: {
          const ticketId = action.payload.data;
          const ticket = state.tickets.find(
            (ticket: TicketDataType) => ticket.id === ticketId
          );
          dispatch(notLoading());

          return {
            ...state,
            state: { ...ticket, ...state.tickets },
          };
        }

        case TicketActionTypes.REGISTER_TICKET: {
          dispatch(notLoading());
          return {
            ...state,
            state: { ...state.tickets, ...action.payload.data },
          };
        }

        default:
          return { ...state };
      }

    case TicketActionTypes.API_RESPONSE_ERROR: {
      switch (action.payload?.actionType) {
        case TicketActionTypes.GET_TICKETS: {
          dispatch(notLoading());

          return {
            ...state,
            tickets: action.payload.error,
          };
        }

        case TicketActionTypes.UPDATE_TICKET: {
          dispatch(notLoading());

          return {
            ...state,
            tickets: action.payload.error,
          };
        }

        case TicketActionTypes.REGISTER_TICKET: {
          dispatch(notLoading());

          return {
            ...state,
            tickets: action.payload.error,
          };
        }

        case TicketActionTypes.DELETE_TICKET: {
          dispatch(notLoading());

          return {
            ...state,
            tickets: action.payload.error,
          };
        }

        default:
          return { ...state };
      }
    }

    case TicketActionTypes.GET_TICKETS: {
      dispatch(loading);
      return { ...state };
    }

    case TicketActionTypes.REGISTER_TICKET: {
      dispatch(loading);
      return { ...state };
    }

    case TicketActionTypes.UPDATE_TICKET: {
      dispatch(loading);
      return { ...state };
    }

    case TicketActionTypes.DELETE_TICKET: {
      dispatch(loading);
      return { ...state };
    }

    default:
      return { ...state };
  }
};

export default Tickets;
