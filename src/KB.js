import React, { useState } from 'react';
import { Typography, Button, List, ListItem, ListItemText, Alert } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { collection, addDoc, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

const KB = () => {
  const [kbEntries, setKbEntries] = useState([]); // List of uploaded KB
  const [uploadStatus, setUploadStatus] = useState(''); // Success/error messages

  // Listen for real-time KB updates from Firebase
  React.useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'kbs'), (snapshot) => {
      const entries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setKbEntries(entries);
    });
    return unsubscribe; // Clean up on unmount
  }, []);

  // Handle file drop
  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    try {
      const text = await file.text();
      let data;
      if (file.name.endsWith('.json')) {
        data = JSON.parse(text); // Parse JSON to array/object
      } else if (file.name.endsWith('.csv')) {
        // Simple CSV parse (topic,content per line)
        data = text.split('\n').map(line => {
          const [topic, content] = line.split(',');
          return { topic, content };
        }).filter(item => item.topic && item.content);
      } else {
        throw new Error('Only JSON or CSV supported!');
      }

      // Save each entry to Firebase
      for (const item of Array.isArray(data) ? data : Object.entries(data)) {
        const entry = Array.isArray(data) ? item : { topic: item[0], content: item[1] };
        await addDoc(collection(db, 'kbs'), entry);
      }

      setUploadStatus('Upload successful! Check the list below.');
    } catch (error) {
      setUploadStatus(`Error: ${error.message}`);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/json': ['.json'], 'text/csv': ['.csv'] },
  });

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Knowledge Base</Typography>
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed #ccc',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center',
          background: isDragActive ? '#f0f0f0' : 'white',
          marginBottom: '20px',
        }}
      >
        <input {...getInputProps()} />
        <p>Drag & drop JSON/CSV here, or click to browse</p>
        <p style={{ fontSize: '12px', color: '#666' }}>
  Example JSON: {`{"shipping": "Ships in 3-5 days."}`}
</p>
      </div>
      {uploadStatus && <Alert severity={uploadStatus.includes('Error') ? 'error' : 'success'}>{uploadStatus}</Alert>}
      
      <Typography variant="h6">Uploaded Entries:</Typography>
      <List>
        {kbEntries.map((entry) => (
          <ListItem key={entry.id}>
            <ListItemText primary={entry.topic || entry.id} secondary={entry.content} />
          </ListItem>
        ))}
      </List>
      <p>These entries will power AI replies—e.g., for "shipping" queries.</p>
    </div>
  );
};

export default KB;