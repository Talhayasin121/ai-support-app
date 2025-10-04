import React from 'react';
import { Typography, Card, CardContent, Button } from '@mui/material';

const Dashboard = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Card>
        <CardContent>
          <Typography>Emails Processed Today: 0</Typography>
          <Typography>Auto-Replies Sent: 0</Typography>
          <Button variant="contained" color="primary">Quick Scan Inbox</Button>
        </CardContent>
      </Card>
      <p>AI ready to analyze and reply to customer emails using your KB!</p>
    </div>
  );
};

export default Dashboard;