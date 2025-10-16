import React from 'react';
import Section1 from './Section1';
import Section2 from './Section2';
import { Container, Row, Col } from 'react-bootstrap';
import AttendanceLineChart from './AttendanceLineChart';
import DepartmentRadarChart from './DepartmentRadarChart';
import AbsenceDoughnutChart from './AbsenceDoughnutChart';
import ApprovalFlowchart from './ApprovalFlowchart';
import AttendanceHistory from '../AttendanceHistory';


const Dashboard = () => {
  return (
    <React.Fragment>
      <div className="container my-4">
        <h2 className="text-center mb-4">Dashboard</h2>
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5>Present</h5>
                <p>20 Students</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5>Absent</h5>
                <p>5 Students</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5>Late</h5>
                <p>3 Students</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
      </div>

      <Section1 />

      <Container fluid className="p-4">
        <h2 className="text-center mb-4">Attendance System Dashboard</h2>
        <Row>
          <Col md={6}><Section1 /></Col>
          <Col md={6}><Section2 /></Col>
        </Row>
        <Row>
          <Col md={6}><AttendanceLineChart /></Col>
          <Col md={6}><DepartmentRadarChart /></Col>
        </Row>
        <Row>
          <Col md={6}><AbsenceDoughnutChart /></Col>
          <Col md={6}><ApprovalFlowchart /></Col>
        </Row>
      </Container>
      <AttendanceHistory />
    </React.Fragment>
  );
};

export default Dashboard;
