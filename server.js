
// Simple Express backend server
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Permite que o servidor entenda o formato JSON
app.use(express.json());

// A LINHA MÁGICA: Avisa o servidor para liberar a sua pasta 'public'
app.use(express.static('public'));

// Echo endpoint (que já estava no seu código)
app.post('/echo', (req, res) => {
  res.json({ received: req.body });
});

// Example users endpoint (que já estava no seu código)
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

app.get('/users', (req, res) => {
  res.json(users);
});

// Simple error handler (que já estava no seu código)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Liga o servidor na porta 3000
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});