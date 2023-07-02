import { Button, ButtonGroup, Dropdown } from "react-bootstrap";

// Hooks
import { useRedux } from "../../hooks";

// types
import { Variant, actionsType } from "./types";

interface SpiltButtonDropdownProps {
  variants: Variant[];
  dropdownItems?: actionsType[];
  title?: string;
  archive?: {
    onclick: any | Function;
    title: string;
  }
};

type DropdownVariant = Variant;

const SplitButtonDropdown = ({ variants, dropdownItems, title, archive }: SpiltButtonDropdownProps) => {
  const { appSelector } = useRedux();

  const selectedRows: [] = appSelector(state => state.Tickets.selectedTickets)
  const splitButtonDropdown: DropdownVariant[] = [...variants];

  return (
    <>
      {(splitButtonDropdown || []).map((color, index) => {
        return (
          <Dropdown
            key={index.toString()}
            as={ButtonGroup}
            className="me-1 mb-2"
          >
            <Button variant={color}>{title}</Button>

            <Dropdown.Toggle split variant={color}>
              <i className="mdi mdi-chevron-down"></i>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {dropdownItems?.map((item, index) => (
                <Dropdown.Item disabled={item.disabled} href={item.url} key={index}>
                  {item.action}
                </Dropdown.Item>
              ))}
              {archive ? (
                <>
                  <Dropdown.Divider />
                  <Dropdown.Item
                    disabled={selectedRows.length > 0 ? false : true}
                    onClick={archive?.onclick}
                  >
                    {archive?.title}
                  </Dropdown.Item>
                </>
              ) : null}
            </Dropdown.Menu>
          </Dropdown>
        );
      })}
    </>
  );
};

export default SplitButtonDropdown;
