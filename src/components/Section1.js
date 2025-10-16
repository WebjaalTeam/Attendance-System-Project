
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Card } from 'react-bootstrap';
import { Chart, CategoryScale,LinearScale,BarController, BarElement,} from 'chart.js';
Chart.register( CategoryScale,LinearScale, BarController, BarElement );



const Section1 = () => {
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
            {
                label: 'Attendance',
                data: [65, 59, 80, 81, 56],
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
            },
        ],
    };

    return (
        <Card className="mb-4">
            <Card.Body>
                <Card.Title>Monthly Attendance</Card.Title>
                <Bar data={data} />
            </Card.Body>
        </Card>
    );
};

export default Section1;
