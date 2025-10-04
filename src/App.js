import React from 'react';
import Navigation from './Navigation';
import Dashboard from './Dashboard';
import Inbox from './Inbox';
import KB from './KB';
import Settings from './Settings';
import './App.css';

function App() {
  const screens = [<Dashboard key="dash" />, <Inbox key="inbox" />, <KB key="kb" />, <Settings key="settings" />];

  return (
    <div className="App">
      <Navigation>
        {screens}
      </Navigation>
    </div>
  );
}

export default App;