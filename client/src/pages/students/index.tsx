import { Breadcrumb, Card, Col, Row } from "react-bootstrap";

// hooks
import { usePageTitle } from "../../hooks";

// Components
import Table from "../../components/Table";

// Dummy data
import {
  records as data,
} from "../tables/AdvancedTable/data";


// Defining columns
const columns = [
  {
    Header: "ID",
    accessor: "id",
    sort: true,
  },
  {
    Header: "Name",
    accessor: "name",
    sort: true,
  },
  {
    Header: "Phone Number",
    accessor: "phone",
    sort: false,
  },
  {
    Header: "Age",
    accessor: "age",
    sort: true,
  },
  {
    Header: "Company",
    accessor: "company",
    sort: false,
  },
];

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
    text: "All",
    value: data.length,
  },
];

type actionProps = {
  title: string,
  link: string,
}[];

const Students = () => {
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
  
  return (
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
                <div className="container-right">
                  {/* Split Button */}
                </div>
              </div>
              
              {/* Divider */}
              <div className="divider"></div>

              {/* TABLE */}
              <Table
                columns={columns}
                data={data}
                pageSize={25}
                sizePerPageList={sizePerPageList}
                isSortable={true}
                pagination={true}
                isSelectable={true}
                isSearchable={true}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Students;
