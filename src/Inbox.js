import React, { useState, useEffect } from 'react';
import { Typography, List, ListItem, ListItemText, Button, Card, CardContent, Chip } from '@mui/material';
import { sampleEmails } from './sampleEmails';

/* global gapi */ // For Gmail fetch

const Inbox = ({ kbEntries, userEmail, isSignedIn }) => {
  const [emails, setEmails] = useState(sampleEmails); // Fallback to samples
  const [replies, setReplies] = useState({});

  // Fetch real emails if signed in
  useEffect(() => {
    if (isSignedIn && userEmail && typeof gapi !== 'undefined') {
      gapi.client.gmail.users.messages.list({ userId: 'me', q: 'is:unread' }).then(response => {
        const msgIds = response.result.messages || [];
        Promise.all(msgIds.slice(0, 5).map(id => gapi.client.gmail.users.messages.get({ userId: 'me', id })))
          .then(messages => setEmails(messages.map(m => ({
            id: m.result.id,
            from: m.result.payload.headers.find(h => h.name === 'From')?.value || 'Unknown',
            subject: m.result.payload.headers.find(h => h.name === 'Subject')?.value || 'No Subject',
            body: m.result.payload.body.data ? atob(m.result.payload.body.data.replace(/-/g, '+').replace(/_/g, '/')) : 'No body',
          }))));
      });
    }
  }, [isSignedIn, userEmail]);

  const generateReply = async (email) => {
    try {
      const response = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailText: email.body, kbEntries }),
      });
      if (!response.ok) throw new Error(`API failed with status ${response.status}`);
      const { reply } = await response.json();
      setReplies(prev => ({ ...prev, [email.id]: reply }));
    } catch (error) {
      console.error('Full Gemini API error:', error);
      setReplies(prev => ({ ...prev, [email.id]: `Error: ${error.message}` }));
    }
  };

  const sendReply = async (emailId, replyText) => {
    try {
      const response = await fetch('/api/send-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: emails.find(e => e.id === emailId).from, replyText, userEmail }),
      });
      if (response.ok) alert('Reply sent!');
      else throw new Error('Send failed');
    } catch (error) {
      alert('Send error: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Inbox</Typography>
      <Typography variant="body1" gutterBottom>
        Sample emails – AI analyzes and suggests replies from your KB.
      </Typography>
      <List>
        {emails.map((email) => (
          <ListItem key={email.id} divider>
            <ListItemText
              primary={`${email.from} - ${email.subject}`}
              secondary={
                <Typography component="div" variant="body2" color="textSecondary">
                  <div>{email.body.substring(0, 100)}...</div>
                  <Chip label={email.sentiment} size="small" style={{ margin: '5px 0' }} />
                  {email.kbMatch && <Chip label={`KB: ${email.kbMatch}`} color="primary" size="small" />}
                </Typography>
              }
            />
            <div>
              <Button variant="outlined" onClick={() => generateReply(email)} style={{ marginRight: 8 }}>
                Generate Reply
              </Button>
              {replies[email.id] && (
                <Card variant="outlined" style={{ marginTop: 8, width: '100%' }}>
                  <CardContent>
                    <Typography variant="body2">Suggested Reply:</Typography>
                    <Typography variant="caption">{replies[email.id]}</Typography>
                    <Button variant="contained" size="small" onClick={() => sendReply(email.id, replies[email.id])} style={{ marginTop: 4 }}>
                      Send
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </ListItem>
        ))}
      </List>
      <p>Toggle auto-replies in Settings to send without review.</p>
    </div>
  );
};

export default Inbox;