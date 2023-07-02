export type Variant =
  | "primary"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "dark"
  | "pink"
  | "secondary";

export type ButtonsWithLabel = {
  variant: Variant;
  icon: string;
  title: string;
};


export interface actionsType {
    action: string;
  url: string;
  disabled?: boolean;
  };