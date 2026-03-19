const functions = require('firebase-functions');
const admin = require('firebase-admin');

// Initialize Firebase Admin
admin.initializeApp();

// Groq API key from environment variables
const GROQ_API_KEY = process.env.GROQ_API_KEY;

/**
 * Cloud Function to validate business ideas using Groq API
 * This function is called from the frontend and securely calls Groq API
 */
exports.validateIdea = functions.https.onRequest(async (req, res) => {
  // Set CORS headers
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { idea, systemPrompt } = req.body;

    if (!idea || !idea.trim()) {
      res.status(400).json({ error: 'Idea is required' });
      return;
    }

    if (!GROQ_API_KEY) {
      console.error('GROQ_API_KEY environment variable not set');
      res.status(500).json({ error: 'API key not configured' });
      return;
    }

    // Call Groq API
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: idea }
        ],
        temperature: 0.7,
        max_tokens: 2048
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Groq API error:', response.status, errorText);
      res.status(response.status).json({ error: 'Groq API error' });
      return;
    }

    const data = await response.json();
    const aiReport = data.choices[0].message.content;

    res.status(200).json({ analysis: aiReport });
  } catch (error) {
    console.error('Function error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});