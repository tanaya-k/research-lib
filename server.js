const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'research-lib' });
});

app.get('/api/papers', (req, res) => {
  res.json([
    {
      title: 'Attention Is All You Need',
      authors: 'Ashish Vaswani et al.',
      year: 2017,
      category: 'Deep Learning'
    },
    {
      title: 'BERT: Pre-training of Deep Bidirectional Transformers',
      authors: 'Jacob Devlin et al.',
      year: 2018,
      category: 'NLP'
    },
    {
      title: 'A Survey on Deep Learning for Time Series Forecasting',
      authors: 'Multiple Authors',
      year: 2024,
      category: 'Forecasting'
    }
  ]);
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Research library running at http://localhost:${PORT}`);
});
