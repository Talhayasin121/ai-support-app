import React, { useState } from 'react';
import { Typography, Switch, FormControlLabel, Box } from '@mui/material';
import { collection, addDoc } from 'firebase/firestore'; // For toggle save
import { db } from './firebase'; // Now in src/

const Settings = ({ autoReplies, setAutoReplies, userEmail }) => {
  const handleToggle = async (event) => {
    const newValue = event.target.checked;
    setAutoReplies(newValue);
    if (userEmail) {
      await addDoc(collection(db, 'userSettings'), { autoReplies: newValue, userId: userEmail });
    }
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