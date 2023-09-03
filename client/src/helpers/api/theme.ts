import { APICore } from "./apiCore";

// Instantiate new APICore;
const api = new APICore();

const getAppTheme = (user_id: any) => {
  const baseURL: string = '/app-theme';
  const theme = api.get(baseURL, {user_id});

  return theme;
}

export { getAppTheme };