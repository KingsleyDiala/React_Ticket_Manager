import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";

type SplitButtonProps = {
  title: string,
  link: string,
}[];

function SplitButton(actions : SplitButtonProps) {
  return (
    <Dropdown as={ButtonGroup}>
      <Button variant="success">Update</Button>

      <Dropdown.Toggle split variant="success" id="dropdown-split-basic">
        <i className="mdi mdi-chevron-down"></i>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Delete</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default SplitButton;
