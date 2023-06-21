import { TicketActionTypes } from "./constant";

export type TicketActionType = {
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
  payload?: {} | string;
};

interface RegisterTicketTypes {
  id: number;
  units: number;
  drive_type: string;
  comment: string;
  price: number;
  paid: boolean;
  payment_method: string;
  student_id: number;
}

export type TicketDataType = {
  id: number,
  created_at: string,
  units: number,
  drive_type: string,
  comment: string,
  price: number,
  created_time: string,
  paid: boolean,
  payment_method: string,
  student_id: number,
  timestamp: string,
};

// common success
export const ticketsApiResponseSuccess = (actionType: string, data: TicketDataType): TicketActionType => ({
  type: TicketActionTypes.API_RESPONSE_SUCCESS,
  payload: { actionType, data },
});

// common error
export const ticketsApiResponseError = (actionType: string, data: TicketDataType): TicketActionType => ({
  type: TicketActionTypes.API_RESPONSE_ERROR,
  payload: { actionType, data },
});

// get all ticket records
export const getTickets = (): TicketActionType => ({
  type: TicketActionTypes.GET_TICKETS,
});

export const updateTicket = (id: number): TicketActionType => ({
  type: TicketActionTypes.UPDATE_TICKET,
  payload: {id},
});

export const registerTicket = (data: RegisterTicketTypes): TicketActionType => ({
  type: TicketActionTypes.REGISTER_TICKET,
  payload: {data},
});

export const deleteTicket = (id: number): TicketActionType => ({
  type: TicketActionTypes.DELETE_TICKET,
  payload: {id},
});

export const setSelectedTickets = (actionType: string, data: any[]): TicketActionType => ({
  type: TicketActionTypes.SELECTED_TICKETS,
  payload: { data, actionType },
})