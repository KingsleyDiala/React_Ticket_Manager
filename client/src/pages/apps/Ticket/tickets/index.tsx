import { Breadcrumb, Card, Col, Row } from "react-bootstrap";

// hooks
import { usePageTitle } from "../../../../hooks";
import { useRedux } from "../../../../hooks";


// Components
import Table from "../../../../components/Table";
import Loader from "../../../../components/Loader";
import Spinner from "../../../../components/Spinner";
import { SplitButtonDropdown } from "../../../../components/Buttons";
import { ModalWithAlerts, OffcanvasPlacement } from "../../../../components/Modals";
import { RegisterTicket } from "../../../../components/form";


// Defining columns
const columns = [
  {
    Header: "ID",
    accessor: "ticket_id",
    sort: true,
    Cell: (e: any) => <a href={`tickets/${e.value}`}>{e.value}</a>,
  },
  {
    Header: "Date Created",
    accessor: "purchase_date",
    sort: true,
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
    Header: "Drive",
    accessor: "drive_type",
    sort: true,
  },
  {
    Header: "Paid",
    accessor: "paid",
    sort: true,
    Cell: (e: any) => (
      <span className={e.value === true ? 'badge ticket-table-bg-success': 'ticket-table-bg-danger'}>
        {e.value === true ? 'Bezahlt' : 'Unbezahlt'}
      </span>
    ),
  },
  {
    Header: "Price",
    accessor: "price",
    sort: true,
  },
  {
    Header: "Edit",
    Cell: (e: any) => (
      <span onClick={() => console.log(e.row.original)
      }>
        <i
          style={{ fontSize: "1.1rem", cursor: "pointer" }}
          className="mdi mdi-lead-pencil ticket-edit-button"
        ></i>
      </span>
    ),
    accessor: "student_id",
  },
];

// type actionProps = {
//   title: string,
//   link: string,
// }[];

const Tickets = () => {
  const { appSelector } = useRedux();


  const tickets: [] =
    appSelector((state) => state.Tickets.tickets) || [];

  const loading: boolean = appSelector((state) => state.Tickets.loading);

  usePageTitle({
    title: "Students",
    breadCrumbItems: [
      {
        path: "/pages/students",
        label: "Students",
      },
      {
        path: "/pages/students",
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
      value: tickets.length,
    },
  ];

  const dropDownItems = [
    {action: 'Save', url: '#'},
    {action: 'Edit', url: '#'},
    {action: 'Delete Selected', url: '#'},
  ]

  const handleArchive = () => {
    return null;
  }

  return loading ? (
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
                    <h4 className="header-title">All Tickets</h4>
                    <Breadcrumb>
                      <Breadcrumb.Item href="/"> Home </Breadcrumb.Item>
                      <Breadcrumb.Item active> Ticket </Breadcrumb.Item>
                    </Breadcrumb>
                  </div>
                  <p className="text-muted font-14 mb-4">
                    An overview of all Tickets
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
                  <ModalWithAlerts
                    variant="danger"
                    buttonTitle="Delete"
                    icon="mdi mdi-trash-can-outline"
                  />

                  <SplitButtonDropdown
                    variants={["primary"]}
                    title="Edit selected"
                    dropdownItems={dropDownItems}
                    archive={{
                      onclick: handleArchive,
                      title: "Archive Selected",
                    }}
                  />

                  <div>
                    <OffcanvasPlacement
                      options={[{ name: "New Ticket", placement: "end" }]}
                    >
                      <RegisterTicket />
                    </OffcanvasPlacement>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* TABLE */}
              {/* Render Table after Api Response */}
              {!tickets.length ? (
                <Spinner size="md" />
              ) : (
                <Table
                  columns={columns}
                  data={tickets}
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

export default Tickets;
