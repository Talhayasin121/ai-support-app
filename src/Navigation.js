import React from 'react';
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { Home, Inbox, Book, Settings } from '@mui/icons-material';
import { useState } from 'react';

const Navigation = ({ children }) => {
  const [value, setValue] = useState(0); // Tracks active tab

  const tabs = [
    { label: 'Dashboard', icon: <Home />, index: 0 },
    { label: 'Inbox', icon: <Inbox />, index: 1 },
    { label: 'KB', icon: <Book />, index: 2 },
    { label: 'Settings', icon: <Settings />, index: 3 },
  ];

  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: '100%' }}>
      <div style={{ flex: 1, paddingBottom: '80px' }}> {/* Main content area */}
        {children[value]} {/* Shows the selected screen */}
      </div>
      <BottomNavigation
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        showLabels
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}
      >
        {tabs.map((tab) => (
          <BottomNavigationAction key={tab.index} label={tab.label} icon={tab.icon} />
        ))}
      </BottomNavigation>
    </div>
  );
};

export default Navigation;