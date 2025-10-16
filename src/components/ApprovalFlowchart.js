import React from 'react';
import ReactFlow from 'react-flow-renderer';
import { Card } from 'react-bootstrap';

const elements = [
  { id: '1', type: 'input', data: { label: 'Request Submitted' }, position: { x: 250, y: 0 } },
  { id: '2', data: { label: 'Manager Approval' }, position: { x: 250, y: 100 } },
  { id: '3', data: { label: 'HR Verification' }, position: { x: 150, y: 200 } },
  { id: '4', data: { label: 'Final Approval' }, position: { x: 350, y: 200 } },
  { id: '5', type: 'output', data: { label: 'Attendance Updated' }, position: { x: 250, y: 300 } },
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
];

const ApprovalFlowchart = () => {
  return (
    <Card className="mb-4" style={{ height: '400px' }}>
      <Card.Body style={{ height: '100%' }}>
        <Card.Title>Approval Process Flowchart</Card.Title>
        <div style={{ width: '100%', height: '300px' }}>
          <ReactFlow elements={elements} />
        </div>
      </Card.Body>
    </Card>
  );
};

export default ApprovalFlowchart;
