import { Breadcrumb, Card, Col, Row } from "react-bootstrap";
import { getStudents } from "../../../../redux/student/actions";

// hooks
import { usePageTitle } from "../../../../hooks";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRedux } from "../../../../hooks";

// Components
import Table from "../../../../components/Table";
import Loader from "../../../../components/Loader";
import Spinner from "../../../../components/Spinner";

// State Type
import { RootState } from "../../../../redux/store";

// Defining columns
const columns = [
  {
    Header: "ID",
    accessor: "id",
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
    Header: "Phone Number",
    accessor: "telephone",
    sort: false,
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
];

// type actionProps = {
//   title: string,
//   link: string,
// }[];

const Students = () => {
  const dispatch = useDispatch();
  const { appSelector } = useRedux();

  const students: [] =
    useSelector((state: RootState) => state.Students.students) || [];

  const { Students } = appSelector((state) => ({
    Students: state.Students.students,
  }));

  const isLoading: boolean = useSelector(
    (state: RootState) => state.Students.loading
  );

  useEffect(() => {
    dispatch(getStudents());
  }, [dispatch]);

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
      value: students.length,
    },
  ];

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
                <div className="container-right">{/* Split Button */}</div>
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
