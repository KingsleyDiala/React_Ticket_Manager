import { Offcanvas } from "react-bootstrap";
import { useState } from "react";

import { PatchStudent as PatchStudentForm } from "../form";

// Types
import { PlacementOption } from "./types";

// Components

interface PlacementOptionsExtend extends PlacementOption {
  student: any;
}

const PatchStudent = ({ name, placement, student }: PlacementOptionsExtend) => {
  const [show, setShow] = useState<boolean>(false);

  /**
   * handle modal toggle
   */
  const toggle = () => {
    setShow((prevState) => !prevState);
  };

  return (
    <>
      <span onClick={toggle}>
        <i
          style={{ fontSize: "1.1rem", cursor: "pointer" }}
          className="mdi mdi-lead-pencil ticket-edit-button"
        ></i>
      </span>
      <Offcanvas show={show} onHide={toggle} placement={placement}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{name}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <PatchStudentForm student={student} />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default PatchStudent;
