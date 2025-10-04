import React, { useState } from 'react';
import { Typography, Switch, FormControlLabel, Box } from '@mui/material';

const Settings = () => {
  const [autoReplies, setAutoReplies] = useState(true); // Default ON

  const handleToggle = (event) => {
    setAutoReplies(event.target.checked);
    // Later: This will call backend to update Firebase
    console.log('Auto-Replies Toggled:', event.target.checked);
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Settings</Typography>
      <Box>
        <FormControlLabel
          control={<Switch checked={autoReplies} onChange={handleToggle} />}
          label="Auto-Replies (When OFF: Hold for manual review)"
        />
      </Box>
      <p>Control your AI email assistant here.</p>
    </div>
  );
};

export default Settings;