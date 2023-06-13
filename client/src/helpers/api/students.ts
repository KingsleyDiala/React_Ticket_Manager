import { APICore } from "./apiCore";

const api = new APICore();

// Students
function getAllRecords() {
  const baseURL = "/students";
  const axiosReturn = api.get(baseURL, {});
  return axiosReturn;
};

export { getAllRecords };