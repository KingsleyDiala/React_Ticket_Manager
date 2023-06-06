import { APICore } from "./apiCore";

const api = new APICore();

// Students
function getAllUsers() {
  const baseURL = '/api/students';
  return api.get(baseURL, {})
};

export { getAllUsers };