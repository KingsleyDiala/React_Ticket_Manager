// Components

import { Card, Form, Button, InputGroup } from "react-bootstrap";

// Hooks
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRedux } from "../../hooks";

// Types
type Option = string | Record<string, any>;

const RegisterStudent = () => {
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

  // Validate Phone number
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (event: any) => {
    const numericValue = event.target.value.replace(/\D/g, ""); // Remove non-digit characters
    setInputValue(numericValue);
  };



  return (
    <Card>
      <Card.Body style={{ padding: ".5rem" }}>
        {/* Form */}
        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="validationCustom01">
            <Form.Label>First name</Form.Label>
            <Form.Control required type="text" placeholder="First name" />
            <Form.Control.Feedback>
              Please Provide a First Name
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="validationCustom02">
            <Form.Label>Last name</Form.Label>
            <Form.Control required type="text" placeholder="Last name" />
            <Form.Control.Feedback>
              Please Provide a Last Name
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="validationCustomUsername">
            <Form.Label>Email</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
              <Form.Control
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
            <Form.Control type="number" placeholder="Telephone" required />
            <Form.Control.Feedback
              defaultValue={inputValue}
              onChange={handleInputChange}
              type="invalid"
            >
              Please provide a valid phone number.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Date of birth */}

          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control type="date" placeholder="Date of Birth" required />
            <Form.Control.Feedback type="invalid">
              Please choose a valid date.
            </Form.Control.Feedback>
          </Form.Group>

          {/* Gender */}

          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>Gender</Form.Label>
            <Form.Select placeholder="Choose gender" required>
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
            <Form.Control type="text" required placeholder="Address" />
            <Form.Control.Feedback type="invalid">
              Please provide a valid address.
            </Form.Control.Feedback>
          </Form.Group>

          {/* City */}
          <Form.Group className="mb-3" controlId="validationCustom03">
            <Form.Label>City</Form.Label>
            <Form.Control type="text" required placeholder="City" />
            <Form.Control.Feedback type="invalid">
              Please provide a valid city.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="validationCustom05">
            <Form.Label>Postcode</Form.Label>
            <Form.Control type="text" required placeholder="Zip" />
            <Form.Control.Feedback type="invalid">
              Please provide a valid Postcode.
            </Form.Control.Feedback>
          </Form.Group>

          <Button type="submit">Submit form</Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default RegisterStudent;
