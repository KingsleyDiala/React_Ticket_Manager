import { Button } from "react-bootstrap";

// types
import { ButtonsWithLabel } from "./types";

type ButtonWithLabelsProps = {
  buttonWithLabels: ButtonsWithLabel[];
  onclick: any | Function;
  classes?: string;
  disabled?: boolean;
};

const ButtonWithLabels = ({ buttonWithLabels, onclick, classes, disabled }: ButtonWithLabelsProps) => {


  return (
    <>
      <div className="button-list">
        {(buttonWithLabels || []).map((item, index) => {
          return (
            <Button
              onClick={onclick}
              disabled={disabled}
              variant={
                disabled === false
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