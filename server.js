
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@cimpay.io' && password === 'demo123') {
    res.redirect('/dashboard');
  } else {
    res.send('<h2>Login failed</h2><p>Incorrect email or password.</p>');
  }
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/dashboard.html'));
});

app.listen(port, () => {
  console.log(`CIMpay dashboard app running at http://localhost:${port}`);
});
