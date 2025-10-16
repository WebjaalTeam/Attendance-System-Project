import React from 'react';
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const AttendanceHistory = () => {
  const attendanceData = [
    { date: "2025-09-01", status: "Present" },
    { date: "2025-09-02", status: "Absent" },
    { date: "2025-09-03", status: "Present" },
    { date: "2025-09-04", status: "Present" },
    { date: "2025-09-05", status: "Absent" },
  ];

  const totalDays = attendanceData.length;
  const presentDays = attendanceData.filter(record => record.status === "Present").length;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(2);

  const csvHeaders = [
    { label: "Date", key: "date" },
    { label: "Status", key: "status" }
  ];

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Attendance History", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [['Date', 'Status']],
      body: attendanceData.map(item => [item.date, item.status])
    });

    doc.text(`Attendance Percentage: ${attendancePercentage}%`, 14, doc.lastAutoTable.finalY + 10);

    doc.save('attendance-history.pdf');
  };

  return (
    <div className="container mt-5">
      <h2>Attendance History</h2>
      <p><strong>Total Days:</strong> {totalDays}</p>
      <p><strong>Present:</strong> {presentDays}</p>
      <p><strong>Attendance Percentage:</strong> {attendancePercentage}%</p>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((record, index) => (
            <tr key={index}>
              <td>{record.date}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button className="btn btn-primary me-2" onClick={downloadPDF}>
          Download as PDF
        </button>

        <CSVLink
          data={attendanceData}
          headers={csvHeaders}
          filename="attendance-history.csv"
          className="btn btn-success"
        >
          Download as CSV
        </CSVLink>
      </div>
    </div>
  );
};

export default AttendanceHistory;
