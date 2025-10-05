import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import admin from 'firebase-admin';
import { initializeApp } from 'firebase-admin/app';

// Initialize Firebase only once
if (!admin.apps.length) {
  initializeApp({
    // Uses Application Default Credentials (ADC) in Vercel/Google Cloud environments
    credential: admin.credential.applicationDefault(),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
}
const db = admin.firestore();

// Check if the API key is present for debugging
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
if (!apiKey) {
    console.error("FATAL ERROR: GOOGLE_GENERATIVE_AI_API_KEY is missing from environment variables.");
}

// Pass API key to Gemini
const genAI = new GoogleGenerativeAI(apiKey);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { emailText, kbEntries = [] } = req.body;

  try {


    // After generating reply
const userSettings = await db.collection('userSettings').where('userId', '==', userEmail).get();
const autoEnabled = userSettings.docs[0]?.data()?.autoReplies || true;
if (autoEnabled) {
  // Auto-send
  await fetch('/api/send-reply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to: 'customer@example.com', replyText: reply, userEmail }),
  });
}
res.status(200).json({ reply, autoSent: autoEnabled });
    // Build KB content
    const kbContent = kbEntries.map(entry => `${entry.topic || 'Info'}: ${entry.content}`).join('\n\n');
    console.log('KB Content (start):', kbContent.substring(0, 100));

    // --- Recommended Model Change: Using gemini-2.5-flash for speed/efficiency ---
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are a professional customer support AI. Analyze this email's intent and sentiment, then generate a concise, helpful reply using the knowledge base. If tone is frustrated, be empathetic. If no match, escalate politely.

Email: ${emailText}

Knowledge Base:
${kbContent || 'No KB available—use general best practices.'}`;

    console.log('Sending prompt to Gemini...');
    const result = await model.generateContent(prompt);
    console.log('Gemini response received.');

    const reply = result.response.text().trim();

    res.status(200).json({ reply, confidence: 'High' });
  } catch (error) {
    // This catches the network/auth errors from the Gemini SDK
    console.error('Gemini API Error (Server-side):', error);
    // Return a more descriptive message if possible
    res.status(500).json({ 
        error: error.message || 'Unknown error occurred while processing the Gemini request.',
        // Hint for debugging key issue
        debug: apiKey ? 'API key is present.' : 'API key is MISSING or UNDEFINED.'
    });
  }
}
