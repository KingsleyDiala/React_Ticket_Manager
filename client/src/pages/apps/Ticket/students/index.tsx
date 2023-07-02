import { Breadcrumb, Card, Col, Row, Tooltip, OverlayTrigger } from "react-bootstrap";

// hooks
import { usePageTitle } from "../../../../hooks";
import { useSelector } from "react-redux";
import {useRedux} from "../../../../hooks";

// Components
import Table from "../../../../components/Table";
import Loader from "../../../../components/Loader";
import Spinner from "../../../../components/Spinner";
import { DeleteStudent } from "../../../../components/Buttons/Delete";
import { SplitButtonDropdown } from "../../../../components/Buttons";
import { RegisterStudent, PatchStudent } from "../../../../components/Modals";

// State Type
import { RootState } from "../../../../redux/store";

// Defining columns
const columns = [
  {
    Header: "ID",
    accessor: "student_id",
    sort: true,
    Cell: (e: any) => (
      <OverlayTrigger
        key={"bottom"}
        placement="bottom"
        overlay={<Tooltip id={`tooltip-bottom`}>View profile</Tooltip>}
      >
        <a href={`students/${e.value}`}>{e.value}</a>
      </OverlayTrigger>
    ),
  },
  {
    Header: "First Name",
    accessor: "first_name",
    sort: true,
  },
  {
    Header: "Last Name",
    accessor: "last_name",
    sort: true,
  },
  {
    Header: "Phone Number",
    accessor: "telephone",
    sort: false,
    clickable: false,
  },
  {
    Header: "Gender",
    accessor: "gender",
    sort: true,
  },
  {
    Header: "Email",
    accessor: "email",
    sort: false,
  },
  {
    Header: "Edit",
    Cell: (e: any) => (
      <PatchStudent name="Edit Ticket" placement="end" student={e.row.original} />
    ),
    accessor: "date_created",
  },
];

// type actionProps = {
//   title: string,
//   link: string,
// }[];

const Students = () => {
  const { appSelector } = useRedux();
  const students: [] = appSelector(state => state.Students.students);
  const selectedRows: [] = appSelector(state => state.Tickets.selectedTickets);

  const isLoading: boolean = useSelector(
    (state: RootState) => state.Students.loading
  );

  usePageTitle({
    title: "Students",
    breadCrumbItems: [
      {
        path: "/pages/ticket-manager/students",
        label: "Students",
      },
      {
        path: "/pages/ticket-manager/tickets",
        label: "Students",
        active: true,
      },
    ],
  });

  // const action: actionProps = [
  //     {title: 'Delete', link: '#'},
  //     {title: 'Another Action', link: '#'},
  //     {title: 'Action 3', link: '#'},
  //   ];

  // Defining Pagination behavior
  const sizePerPageList = [
    {
      text: "5",
      value: 5,
    },
    {
      text: "10",
      value: 10,
    },
    {
      text: "25",
      value: 25,
    },
    {
      text: "50",
      value: 50,
    },
    {
      text: "All",
      value: students.length,
    },
  ];

  const dropDownItems = [
    { action: "Save", url: "#" },
    { action: "Edit", url: "#", disabled: selectedRows.length  > 0 && selectedRows.length < 2 ? false : true},
    { action: "Delete Selected", url: "#", disabled: selectedRows.length > 0 ? false : true },
  ];

  // Handle Archive
  const handleArchive = () => {
    return null;
  }

  return isLoading ? (
    <Loader />
  ) : (
    <>
      <Row>
        <Col>
          <Card>
            <Card.Body>
              <div className="top-container">
                <div className="container-left">
                  <div className="breadcrumbContainer">
                    <h4 className="header-title">All Students</h4>
                    <Breadcrumb>
                      <Breadcrumb.Item href="/"> Home </Breadcrumb.Item>
                      <Breadcrumb.Item active> Student </Breadcrumb.Item>
                    </Breadcrumb>
                  </div>
                  <p className="text-muted font-14 mb-4">
                    An overview of all students
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    columnGap: ".5rem",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  className="container-right"
                >
                  {/* Buttons */}
                  {/* DELETE BUTTON */}
                  <DeleteStudent
                    variant="danger"
                    buttonTitle="Delete"
                    icon="mdi mdi-trash-can-outline"
                  />

                  {/* Multi Action Button */}
                  <SplitButtonDropdown
                    variants={["primary"]}
                    title="Select Action"
                    dropdownItems={dropDownItems}
                    archive={{
                      onclick: handleArchive,
                      title: "Archive Selected",
                    }}
                    />
                    
                    {/* Register Student Form from component modal */}
                    <RegisterStudent />
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* TABLE */}
              {/* Render Table after Api Response */}
              {!students.length ? (
                <Spinner size="md" />
              ) : (
                <Table
                  columns={columns}
                  data={students}
                  pageSize={25}
                  sizePerPageList={sizePerPageList}
                  isSortable={true}
                  pagination={true}
                  isSelectable={true}
                  isSearchable={true}
                />
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Students;
