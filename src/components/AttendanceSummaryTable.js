
import React from 'react';
import { Card, Table } from 'react-bootstrap';

const AttendanceSummaryTable = () => {
  const summary = [
    { metric: 'Total Employees', value: 150 },
    { metric: 'Total Present', value: 120 },
    { metric: 'Total Absent', value: 20 },
    { metric: 'On Leave', value: 10 },
  ];

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title>Summary Statistics</Card.Title>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {summary.map((row, index) => (
              <tr key={index}>
                <td>{row.metric}</td>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default AttendanceSummaryTable;
