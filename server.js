const { Client } = require('pg');
const express = require('express');
const app = express();
const port = 3000;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

client.connect()
  .then(() => console.log('successfully connected to PostgreSQL!'))
  .catch(err => console.error('error connecting to PostgreSQL:', err));

app.get('/', (req, res) => {
  res.send('<h1>Hello, DevOps portfolio! 🚀</h1>');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});