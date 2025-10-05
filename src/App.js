/* global gapi */
import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import Dashboard from './Dashboard';
import Inbox from './Inbox';
import KB from './KB';
import Settings from './Settings';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import './App.css';

function App() {
  const [kbEntries, setKbEntries] = useState([]);
  const [userEmail, setUserEmail] = useState('');
  const [isSignedIn, setIsSignedIn] = useState(false);

  // KB sync
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'kbs'), (snapshot) => {
      setKbEntries(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  // Gmail auth with dev-safe load
  useEffect(() => {
    const loadGapi = () => {
      if (typeof gapi !== 'undefined') {
        initGmail();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.async = true;
      script.defer = true;
      script.onerror = () => console.error('gapi script load failed – check extensions/network');
      script.onload = initGmail;
      document.head.appendChild(script);
    };

    const initGmail = () => {
      gapi.load('client:auth2', () => {
        gapi.client.init({
          clientId: '713148898728-ltdia3l9mabdlebh0ech93mft4cbqtjs.apps.googleusercontent.com',
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest'],
          scope: 'https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send',
        }).then(() => {
          const authInstance = gapi.auth2.getAuthInstance();
          authInstance.isSignedIn.listen((signedIn) => setIsSignedIn(signedIn));
          if (authInstance.isSignedIn.get()) {
            setUserEmail(authInstance.currentUser.get().getBasicProfile().getEmail());
          }
        }).catch((error) => console.error('Gmail init error (CSP/redirect?):', error));
      });
    };

    loadGapi();
  }, []);

  const screens = [
    <Dashboard key="dash" />,
    <Inbox key="inbox" kbEntries={kbEntries} userEmail={userEmail} isSignedIn={isSignedIn} />,
    <KB key="kb" />,
    <Settings key="settings" userEmail={userEmail} />
  ];

  return (
    <div className="App">
      <Navigation>
        {screens}
      </Navigation>
    </div>
  );
}

export default App;