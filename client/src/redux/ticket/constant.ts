export enum TicketActionTypes {
  API_RESPONSE_SUCCESS = "@@tickets/api_response_success",
  API_RESPONSE_ERROR = "@@tickets/api_response_error",

  GET_TICKETS = "@@tickets/api/get_tickets",
  GET_TICKET = "@@tickets/api/get_ticket",
  UPDATE_TICKET = "@@tickets/api/update_ticket",
  DELETE_TICKET = "@@tickets/api/delete_ticket",
  REGISTER_TICKET = "@@tickets/api/register_ticket",
  SET_SELECTED_TICKETS = '@@tickets/set_selected_tickets',
  CLEAR_SELECTED_TICKETS = '@@tickets/clear_selected_tickets',
  SELECTED_TICKETS = '@@tickets/selected_tickets',
}
