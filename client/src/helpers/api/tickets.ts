import { APICore } from "./apiCore";

// Instantiate apiCore
const api = new APICore();


function getAllRecords() {
  const baseURL = '/tickets';
  const response = api.get(baseURL, {});
  return response;
}

export { getAllRecords };