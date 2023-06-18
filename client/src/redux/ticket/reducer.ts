import { TicketActionTypes } from "./constant";
import { TicketDataType } from "./actions";


const INIT_STATE = {
  tickets: [],
  loading: false,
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
  loading: boolean
}

const Tickets = (
  state: stateType = INIT_STATE,
  action: TicketActionType
): any => {

  switch (action.type) {
    case TicketActionTypes.API_RESPONSE_SUCCESS:
      switch (action.payload?.actionType) {
        case TicketActionTypes.GET_TICKETS: {

          return {
            ...state,
            tickets: action.payload.data,
            loading: false,
          };
        }

        case TicketActionTypes.UPDATE_TICKET: {
          const ticket: TicketDataType | any = action.payload.data;

          return {
            ...state,
            tickets: { ...state.tickets, ...ticket, loading: false },
          };
        }

        case TicketActionTypes.DELETE_TICKET: {
          const ticketId = action.payload.data;
          const ticket = state.tickets.find(
            (ticket: TicketDataType) => ticket.id === ticketId
          );

          return {
            ...state,
            state: { ...ticket, ...state.tickets, loading: false },
          };
        }

        case TicketActionTypes.REGISTER_TICKET: {

          return {
            ...state,
            state: { ...state.tickets, ...action.payload.data, loading: false },
          };
        }

        default:
          return { ...state };
      }

    case TicketActionTypes.API_RESPONSE_ERROR: {
      switch (action.payload?.actionType) {
        case TicketActionTypes.GET_TICKETS: {

          return {
            ...state,
            tickets: action.payload.error,
            loading: false,
          };
        }

        case TicketActionTypes.UPDATE_TICKET: {


          return {
            ...state,
            tickets: action.payload.error,
            loading: false,
          };
        }

        case TicketActionTypes.REGISTER_TICKET: {


          return {
            ...state,
            tickets: action.payload.error,
            loading: false,
          };
        }

        case TicketActionTypes.DELETE_TICKET: {


          return {
            ...state,
            tickets: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }
    }

    case TicketActionTypes.GET_TICKETS: {

      return { ...state, loading: true };
    }

    case TicketActionTypes.REGISTER_TICKET: {

      return { ...state, loading: true,};
    }

    case TicketActionTypes.UPDATE_TICKET: {

      return { ...state, loading: true,};
    }

    case TicketActionTypes.DELETE_TICKET: {

      return { ...state, loading: true, };
    }

    default:
      return { ...state };
  }
};

export default Tickets;
