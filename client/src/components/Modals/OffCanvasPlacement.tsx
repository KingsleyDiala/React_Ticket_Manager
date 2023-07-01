import { useState, ReactNode } from "react";
import { Offcanvas, Button } from "react-bootstrap";

// types
import { PlacementOption } from "./types";

// Components

type OffcanvasPlacementProps = {
  options: PlacementOption[];
  children: ReactNode;
};

interface PlacementOptionsExtend extends PlacementOption {
  children: ReactNode;
}

const PlacementButton = ({ name, placement, children }: PlacementOptionsExtend) => {
  const [show, setShow] = useState<boolean>(false);

  /**
   * handle modal toggle
   */
  const toggle = () => {
    setShow((prevState) => !prevState);
  };

  return (
    <>
      <Button variant="success" onClick={toggle}>
        <span className="btn-label">
          <i className="fe-plus"></i>
        </span>
        {name}
      </Button>
      <Offcanvas show={show} onHide={toggle} placement={placement}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Add New Ticket</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {children}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

const OffcanvasPlacement = ({ options, children }: OffcanvasPlacementProps) => {
  return (
        <div className="button-list" style={{marginBottom: '0'}}>
          {(options || []).map((option, index) => (
            <PlacementButton
              children={children}
              key={index.toString()}
              placement={option.placement!}
              name={option.name}
            />
          ))}
        </div>
  );
};

export default OffcanvasPlacement;
