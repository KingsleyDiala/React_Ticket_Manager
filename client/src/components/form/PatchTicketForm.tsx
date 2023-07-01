import { Card, Form, Button, InputGroup } from "react-bootstrap";
import { Typeahead } from "react-bootstrap-typeahead";

// Components
import Select from "react-select";
import FormInput from "./FormInput";
// Hooks
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRedux } from "../../hooks";

// Types
type Option = string | Record<string, any>;

interface TicketTypes {
  address: string;
  birthday: string;
  city: string;
  comment: string;
  date_created: string;
  drive_type: string;
  email: string;
  first_name: string;
  gender: string;
  last_name: string;
  paid: boolean;
  payment_method: string;
  postcode: string;
  price: string;
  purchase_date: string;
  purchase_time: string;
  student_id: string;
  telephone: string;
  ticket_id: string;
  time_created: string;
  timestamp: string;
  units: number;
}
export interface PatchTicketProps {
  ticket: TicketTypes;
}

const PatchTicketForm = ({ ticket }: PatchTicketProps) => {
  const [validated, setValidated] = useState<boolean>(false);
  const [singleSelections, setSingleSelections] = useState<Option[]>([]);

  const onChangeSingleSelection = (selected: Option[]) => {
    setSingleSelections(selected);
  };

  /*
   * handle form submission
   */
  const handleSubmit = (event: any) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);
  };

  /*
   * form methods
   */
  const methods = useForm({
    defaultValues: {
      password: "12345",
      statictext: "email@example.com",
      color: "#35b8e0",
    },
  });
  const {
    register,
    control,
    formState: { errors },
  } = methods;

  const { appSelector } = useRedux();

  // array of students
  const students: [] = appSelector((state) => state.Students.students) || [];

  const options: Array<Option> = students.map((student: any, key) => {
    return {
      id: key,
      value: student.student_id,
      label: student.first_name + " " + student.last_name,
    };
  });

  return (
    <Card>
      <Card.Body style={{ padding: ".5rem" }}>
        {/* Form */}
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          {/* Student */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationTooltip01"
          >
            <Form.Label>Choose a student</Form.Label>
            <Typeahead
              disabled
              id="select2"
              labelKey={"label"}
              multiple={false}
              onChange={onChangeSingleSelection}
              options={options}
              placeholder="Choose a student..."
              selected={singleSelections}
              defaultInputValue={ticket.first_name + " " + ticket.last_name}
            />
          </Form.Group>

          {/* Drive Type */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustonTooltip02"
          >
            <Form.Label>Drive type</Form.Label>
            <Select
              defaultInputValue={ticket.drive_type}
              className="react-select react-select-container"
              classNamePrefix="react-select"
              options={[
                { value: "Simulator", label: "Simulator" },
                { value: "Unterweisung", label: "Unterweisung" },
                { value: "Übungsfahrt", label: "Übungsfahrt" },
                { value: "Sonderfahrt", label: "Sonderfahrt" },
                { value: "Prüfungsfahrt", label: "Prüfungsfahrt" },
                <Form.Control.Feedback type="invalid" tooltip>
                  Select a student.
                </Form.Control.Feedback>,
              ]}
            ></Select>
          </Form.Group>

          {/* Units */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustonTooltip03"
          >
            <Form.Label>Units</Form.Label>
            <Select
              defaultInputValue={`${ticket.units}`}
              className="react-select react-select-container"
              classNamePrefix="react-select"
              options={[
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
              ]}
            ></Select>
          </Form.Group>

          {/* Price */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustonTooltip04"
          >
            <Form.Label>Price</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text id="inputGroupPrepend">€</InputGroup.Text>
              <Form.Control
                defaultValue={ticket.price}
                type="number"
                placeholder="Price"
                aria-describedby="inputGroupPrepend"
                required
              />
              <Form.Control.Feedback type="invalid" tooltip>
                Please enter price.
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Paid */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustomTooltip05"
          >
            <Form.Label>Paid</Form.Label>
            <Select
              defaultInputValue={ticket.paid === true ? "Ja" : "Nein"}
              className="react-select react-select-container"
              classNamePrefix="react-select"
              options={[
                { value: "true", label: "Ja" },
                { value: "false", label: "Nein" },
              ]}
            ></Select>
            <Form.Control.Feedback type="invalid" tooltip>
              Select option.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Payment Method */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustomTooltip06"
          >
            <Form.Label>Payment Method</Form.Label>
            <Select
              defaultInputValue={ticket.payment_method}
              className="react-select react-select-container"
              classNamePrefix="react-select"
              options={[
                { value: "EC", label: "EC" },
                { value: "Kasse", label: "kasse" },
                { value: "Überweisung", label: "Überweisung" },
              ]}
            ></Select>
            <Form.Control.Feedback type="invalid" tooltip>
              Select option.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Comments */}
          <Form.Group
            className="position-relative mb-3"
            controlId="validationCustomTooltip07"
          >
            <Form.Label>Comments</Form.Label>
            <FormInput
              defaultValue={ticket.comment}
              type="textarea"
              name="textarea"
              rows={5}
              containerClass={"mb-3"}
              key="textarea"
              errors={errors}
              control={control}
              register={register}
            />
            <Form.Control.Feedback type="invalid" tooltip>
              Select option.
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">Update Ticket</Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default PatchTicketForm;
