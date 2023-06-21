import { Button } from "react-bootstrap";
// Hooks
import { useRedux } from "../../hooks";

// types
import { ButtonsWithLabel } from "./types";

type ButtonWithLabelsProps = {
  buttonWithLabels: ButtonsWithLabel[];
  onclick: any | Function;
  classes?: string;
};

const ButtonWithLabels = ({ buttonWithLabels, onclick, classes }: ButtonWithLabelsProps) => {
  const { appSelector } = useRedux();
  const selectedTickets: [] = appSelector(state => state.Tickets.selectedTickets);

  return (
    <>
      <div className="button-list">
        {(buttonWithLabels || []).map((item, index) => {
          return (
            <Button
              onClick={onclick}
              disabled={selectedTickets.length > 0 ? false : true}
              variant={
                selectedTickets.length > 0
                  ? item.variant
                  : "soft-" + item.variant
              }
              className={` ${classes} waves-effect waves-light btn-soft`}
              key={index.toString()}
            >
              <span className="btn-label">
                <i className={item.icon}></i>
              </span>
              {item.title}
            </Button>
          );
        })}
      </div>
      <br />
    </>
  );
};

export default ButtonWithLabels;