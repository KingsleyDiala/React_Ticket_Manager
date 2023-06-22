import { useState } from "react";
import { Offcanvas, Button } from "react-bootstrap";

// types
import { PlacementOption } from "./types";

// Components
import { NewTicket } from "../form";

type OffcanvasPlacementProps = {
  options: PlacementOption[];
};

const PlacementButton = ({ name, placement }: PlacementOption) => {
  const [show, setShow] = useState<boolean>(false);

  /**
   * handle modal toggle
   */
  const toggle = () => {
    setShow((prevState) => !prevState);
  };

  return (
    <>
      <Button variant="success" onClick={toggle}> {name}</Button>
      <Offcanvas show={show} onHide={toggle} placement={placement}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Add New Ticket</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <NewTicket />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

const OffcanvasPlacement = ({ options }: OffcanvasPlacementProps) => {
  return (
        <div className="button-list" style={{marginBottom: '0'}}>
          {(options || []).map((option, index) => (
            <PlacementButton
              key={index.toString()}
              placement={option.placement!}
              name={option.name}
            />
          ))}
        </div>
  );
};

export default OffcanvasPlacement;
