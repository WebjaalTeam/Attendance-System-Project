
import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Card } from 'react-bootstrap';

const Section2 = () => {
  const data = {
    labels: ['Present', 'Absent', 'On Leave'],
    datasets: [
      {
        label: 'Attendance Breakdown',
        data: [300, 50, 100],
        backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'],
      },
    ],
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title>Attendance Breakdown</Card.Title>
        <Pie data={data} />
      </Card.Body>
    </Card>
  );
};

export default Section2;
