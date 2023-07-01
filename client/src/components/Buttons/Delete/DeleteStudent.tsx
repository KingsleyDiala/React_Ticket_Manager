import { useState, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import classNames from "classnames";

// Types
import { ModalWithAlertsVariant } from "../../Modals/types";

// Component
import { ButtonWithLabels } from "..";

// Hooks
import { useRedux } from "../../../hooks";

interface ModalWithAlertsProps {
  variant: ModalWithAlertsVariant;
  buttonTitle: string;
  icon: string;
}

const DeleteStudent = ({
  variant,
  buttonTitle,
  icon,
}: ModalWithAlertsProps) => {
  // Selected students in global state
  const { appSelector } = useRedux();
  const selectedStudents: [] = appSelector(state => state.Tickets.selectedTickets);

  const [fillModal, setFillModal] = useState<boolean>(false);
  const [modal, setModal] = useState<boolean>(false);

  const [className, setClassName] = useState<string>("");

  // Show/hide the modal
  const fillToggle = () => {
    setFillModal(!fillModal);
  };

  const toggle = () => {
    setModal(!modal);
  };

  // Opens modal with custom fill class
  const openModalWithFillClass = (className: string) => {
    setClassName(className);
    fillToggle();
  };

  // Opens modal with custom class
  const openModalWithClass = (className: string) => {
    setClassName(className);
    toggle();
  };


  return (
    <>
      <div className="button-list">
        <ButtonWithLabels
          disabled={selectedStudents.length > 0 ? false : true}
          classes="me-1"
          onclick={() => openModalWithClass(variant)}
          buttonWithLabels={[
            {
              variant: variant,
              icon: icon,
              title: buttonTitle,
            },
          ]}
        />
      </div>

      <Modal show={fillModal} onHide={fillToggle} size="sm">
        <div className={classNames("modal-filled", "bg-" + className)}>
          <Modal.Body className="p-4">
            <div className="text-center">
              <i className="dripicons-checkmark h1 text-white"></i>
              <h4 className="mt-2 text-white">Well Done!</h4>
              <p className="mt-3 text-white">
                Success! <br/> Task completed!
              </p>
              <Button onClick={fillToggle} className="btn-light my-2">
                Continue
              </Button>
            </div>
          </Modal.Body>
        </div>
      </Modal>

      <Modal show={modal} onHide={toggle} size="sm">
        <div>
          <Modal.Body className="p-4">
            <div className="text-center">
              <i
                className={classNames(
                  "dripicons-information",
                  "h1",
                  "text-" + className
                )}
              ></i>
              <h4 className="mt-2">Heads up!</h4>
              <p className="mt-3">
                Are you sure you want to continue with this process? <br></br> <strong> This process can not be undone.</strong>
              </p>
              <Button
                onClick={() => {
                  toggle();
                  openModalWithFillClass(variant);
                }}
                className={classNames("my-2", "btn-" + className)}
              >
                Continue
              </Button>
            </div>
          </Modal.Body>
        </div>
      </Modal>
    </>
  );
};

export default DeleteStudent;
