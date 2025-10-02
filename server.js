const express = require('express');
require('dotenv').config();
const app = express();
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');

const genAI = new GoogleGenAI({});

app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
  const response = await genAI.models.generateContent({
    model: 'models/gemini-2.5-pro',
    contents: 'Give me a random greeting',
  });
  res.json(response);
});

app.post('/generate', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const response = await genAI.models.generateContent({
      model: 'models/gemini-2.5-pro',
      contents: prompt,
    });

    res.json(response);
  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.get('/models', async (req, res) => {
  try {
    const models = await genAI.models.list();
    res.json(models);
  } catch (error) {
    console.error('Error listing models:', error);
    res.status(500).json({ error: 'Failed to list models' });
  }
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
