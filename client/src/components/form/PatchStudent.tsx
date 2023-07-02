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

interface StudentType {
  student_id: string;
  first_name: string;
  last_name: string;
  gender: string;
  birthday: string;
  email: string;
  telephone: string;
  address: string | null;
  city: string | null;
  date_created: string;
  time_created: string;
  postcode: string | null;
}
export interface PatchTicketProps {
  student: StudentType;
}

const PatchStudent = ({ student }: PatchTicketProps) => {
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


  // Format date from server to client side
  function formatDate(dateString: string) {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    // Zero-padding day and month if needed
    const formattedDay = day < 10 ? `0${day}` : day;
    const formattedMonth = month < 10 ? `0${month}` : month;

    // Create the formatted date string
    const formattedDate = `${formattedDay}.${formattedMonth}.${year}`;

    return formattedDate;
  }

  return (
    <Card>
      <Card.Body style={{ padding: ".5rem" }}>
        {/* Form */}
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="validationCustom01">
            <Form.Label>First name</Form.Label>
            <Form.Control
              defaultValue={student.first_name}
              required
              type="text"
              placeholder="First name"
            />
            <Form.Control.Feedback>
              Please Provide a First Name
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="validationCustom02">
            <Form.Label>Last name</Form.Label>
            <Form.Control
              defaultValue={student.last_name}
              required
              type="text"
              placeholder="Last name"
            />
            <Form.Control.Feedback>
              Please Provide a Last Name
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="validationCustomUsername">
            <Form.Label>Email</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
              <Form.Control
                defaultValue={student.email}
                type="text"
                placeholder="Email"
                aria-describedby="inputGroupPrepend"
                required
              />
              <Form.Control.Feedback type="invalid">
                Please provide a valid email
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Telephone */}
          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Telephone</Form.Label>
            <Form.Control
              defaultValue={student.telephone}
              type="text"
              placeholder="Telephone"
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid phone number.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Date of birth */}

          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              defaultValue={formatDate(student.birthday)}
              type="date"
              placeholder="Date of Birth"
              required
            />
            <Form.Control.Feedback type="invalid">
              Please choose a valid date.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Gender */}

          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              defaultValue={student.gender}
              placeholder="Choose gender"
              required
            >
              <option value="Männlich">Männlich</option>
              <option value="Weiblich">Weiblich</option>
              <option value="Divers">Divers</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please choose a gender.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Address */}
          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Address</Form.Label>
            <Form.Control
              defaultValue={student.address ? student.address : ""}
              type="text"
              required
              placeholder="Address"
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid address.
            </Form.Control.Feedback>
          </Form.Group>

          {/* City */}
          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>City</Form.Label>
            <Form.Control
              defaultValue={student.city ? student.city : ""}
              type="text"
              required
              placeholder="City"
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid city.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="validationCustom05">
            <Form.Label>Postcode</Form.Label>
            <Form.Control
              defaultValue={student.postcode ? student.postcode : ""}
              type="text"
              required
              placeholder="Zip"
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid Postcode.
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">Update Student</Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default PatchStudent;
