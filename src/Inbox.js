import React, { useState } from 'react';
import { Typography, List, ListItem, ListItemText, Button, Card, CardContent, Chip } from '@mui/material';
import { sampleEmails, fakeKB } from './sampleEmails';

const Inbox = () => {
  const [emails] = useState(sampleEmails); // Fake data
  const [replies, setReplies] = useState({}); // Stores generated replies per email ID

  const generateReply = (email) => {
    const kbKey = email.kbMatch;
    let replyText = 'Thanks for your email! Let me check that for you.';
    
    if (kbKey && fakeKB[kbKey]) {
      replyText = `Hi ${email.from.split('@')[0]}, ${fakeKB[kbKey]} If you need more help, just reply. Best, Your Team`;
    } else {
      replyText += ' (Escalating to human—complex query detected.)';
    }

    setReplies(prev => ({ ...prev, [email.id]: replyText }));
    // Later: Call backend /api/generate with OpenAI/Grok + real KB from Firebase
  };

  const sendReply = (emailId) => {
    // Placeholder—later: POST to backend for SendGrid
    alert(`Reply sent to ${emails.find(e => e.id === emailId).from}!`);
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
                <React.Fragment>
                  <div>{email.body.substring(0, 100)}...</div>
                  <Chip label={email.sentiment} size="small" style={{ margin: '5px 0' }} />
                  {email.kbMatch && <Chip label={`KB: ${email.kbMatch}`} color="primary" size="small" />}
                </React.Fragment>
              }
            />
            <div>
              <Button 
                variant="outlined" 
                onClick={() => generateReply(email)}
                style={{ marginRight: 8 }}
              >
                Generate Reply
              </Button>
              {replies[email.id] && (
                <Card variant="outlined" style={{ marginTop: 8, width: '100%' }}>
                  <CardContent>
                    <Typography variant="body2">Suggested Reply:</Typography>
                    <Typography variant="caption">{replies[email.id]}</Typography>
                    <Button 
                      variant="contained" 
                      size="small" 
                      onClick={() => sendReply(email.id)}
                      style={{ marginTop: 4 }}
                    >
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