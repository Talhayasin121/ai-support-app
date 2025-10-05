import 'dotenv/config';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { to, replyText, userEmail } = req.body;

  try {
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: userEmail,
        pass: process.env.GMAIL_APP_PASSWORD, // App password from Gmail settings
      },
    });

    await transporter.sendMail({
      from: userEmail,
      to,
      subject: 'Re: Your Query',
      text: replyText,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Send error:', error);
    res.status(500).json({ error: error.message });
  }
}const sendReply = async (emailId, replyText) => {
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