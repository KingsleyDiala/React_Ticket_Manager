// Hooks
import { useRedux } from "../../hooks";
import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import classNames from "classnames";

// Types
import { ModalWithAlertsVariant } from "./types";

// Component
import { ButtonWithLabels } from "../Buttons";

interface ModalWithAlertsProps {
  variant: ModalWithAlertsVariant;
  buttonTitle: string;
  icon: string
}

const ModalWithAlerts = ({ variant, buttonTitle, icon }: ModalWithAlertsProps) => {

  const { appSelector } = useRedux();
  const selectedTickets: [] = appSelector(state => state.Tickets.selectedTickets);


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

        <div className="button-list" >
        <ButtonWithLabels
            disabled={selectedTickets.length > 0 ? false : true}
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
                  Cras mattis consectetur purus sit amet fermentum. Cras justo
                  odio, dapibus ac facilisis in, egestas eget quam.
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
                  Cras mattis consectetur purus sit amet fermentum. Cras justo
                  odio, dapibus ac facilisis in, egestas eget quam.
                </p>
                <Button
                  onClick={() => {
                    toggle()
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

export default ModalWithAlerts;
