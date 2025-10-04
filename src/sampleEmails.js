export const sampleEmails = [
  {
    id: 1,
    from: 'customer1@example.com',
    subject: 'Where is my order?',
    body: 'Hi, I ordered a shirt last week and it\'s still not here. Can you check?',
    sentiment: 'Neutral',
    kbMatch: 'shipping' // Will trigger KB reply
  },
  {
    id: 2,
    from: 'user2@example.com',
    subject: 'Refund request',
    body: 'The product arrived damaged. I want a full refund please.',
    sentiment: 'Frustrated',
    kbMatch: 'refunds'
  },
  {
    id: 3,
    from: 'buyer3@example.com',
    subject: 'Thanks for the quick response!',
    body: 'Just confirming my order #123 is on track.',
    sentiment: 'Positive',
    kbMatch: null // No match—escalate?
  }
];

// Fake KB snippet for MVP (later from Firebase)
export const fakeKB = {
  shipping: 'Orders ship in 3-5 days. Track your package here: [link].',
  refunds: 'We offer 30-day refunds for damaged items. Reply with photos for processing.'
};