
import React from 'react';
import { Card, Table } from 'react-bootstrap';

const AttendanceHeatmap = () => {
  const data = [
    ['Mon', 'P', 'A', 'P', 'P', 'P'],
    ['Tue', 'P', 'P', 'A', 'P', 'P'],
    ['Wed', 'P', 'P', 'P', 'A', 'P'],
    ['Thu', 'A', 'P', 'P', 'P', 'A'],
    ['Fri', 'P', 'P', 'P', 'P', 'P'],
  ];

  const getColor = (status) => {
    switch (status) {
      case 'P': return '#28a745';
      case 'A': return '#dc3545';
      default: return '#ffc107';
    }
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title>Attendance Heatmap</Card.Title>
        <Table bordered>
          <thead>
            <tr>
              <th>Day</th>
              <th>Emp 1</th>
              <th>Emp 2</th>
              <th>Emp 3</th>
              <th>Emp 4</th>
              <th>Emp 5</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx}>
                {row.map((cell, i) => (
                  <td key={i} style={{ backgroundColor: getColor(cell), color: '#fff', textAlign: 'center' }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default AttendanceHeatmap;
