
import React from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Card } from 'react-bootstrap';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const DepartmentRadarChart = () => {
  const data = {
    labels: ['HR', 'Engineering', 'Sales', 'Marketing', 'Support'],
    datasets: [
      {
        label: 'Attendance %',
        data: [90, 85, 75, 80, 70],
        backgroundColor: 'rgba(34, 202, 236, 0.2)',
        borderColor: 'rgba(34, 202, 236, 1)',
        pointBackgroundColor: 'rgba(34, 202, 236, 1)',
      },
    ],
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title>Department Comparison</Card.Title>
        <Radar data={data} />
      </Card.Body>
    </Card>
  );
};

export default DepartmentRadarChart;
