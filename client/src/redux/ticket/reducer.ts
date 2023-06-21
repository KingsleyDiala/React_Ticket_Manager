import { TicketActionTypes } from "./constant";
import { TicketDataType } from "./actions";


const INIT_STATE = {
  tickets: [],
  loading: false,
  selectedTickets: []
};

interface TicketActionType {
  type:
  | TicketActionTypes.API_RESPONSE_ERROR
  | TicketActionTypes.API_RESPONSE_SUCCESS
  | TicketActionTypes.DELETE_TICKET
  | TicketActionTypes.GET_TICKETS
  | TicketActionTypes.GET_TICKET
  | TicketActionTypes.REGISTER_TICKET
  | TicketActionTypes.UPDATE_TICKET
  | TicketActionTypes.SET_SELECTED_TICKETS
  | TicketActionTypes.SELECTED_TICKETS
  | TicketActionTypes.CLEAR_SELECTED_TICKETS;
  payload?: {
    actionType?: string;
    data?: [] | {} | undefined;
    error?: string;
  };
}

interface stateType {
  tickets: any;
  loading: boolean;
  selectedTickets: any[];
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

    case TicketActionTypes.SELECTED_TICKETS: {
      switch (action.payload?.actionType) {
        case TicketActionTypes.SET_SELECTED_TICKETS: {
          return { ...state, selectedTickets: action.payload.data };
        }
        case TicketActionTypes.CLEAR_SELECTED_TICKETS: {
          return { ...state, selectedTickets: [] };
        }
        
        default:
          return {...state}
      }
    }

    case TicketActionTypes.GET_TICKETS: {
      return { ...state, loading: true };
    }

    case TicketActionTypes.REGISTER_TICKET: {
      return { ...state, loading: true };
    }

    case TicketActionTypes.UPDATE_TICKET: {
      return { ...state, loading: true };
    }

    case TicketActionTypes.DELETE_TICKET: {
      return { ...state, loading: true };
    }

    default:
      return { ...state };
  }
};

export default Tickets;
