const express = require('express'); 
const path = require('path'); 
const app = express(); 
require('dotenv').config();
const PORT = process.env.PORT || 3000; 
 
// ---------- Middleware ---------- 
app.use(express.urlencoded({ extended: true }));            // read form data 
app.use(express.static(path.join(__dirname, 'public')));    // serve CSS, images, JS 
 
// ---------- Temporary data (until we use a database in Unit 5) ---------- 
const students = []; 
 
// ---------- Routes ---------- 
app.get('/', (req, res) => { 
  res.sendFile(path.join(__dirname, 'views', 'index.html')); 
}); 
 
app.get('/register', (req, res) => { 
  res.sendFile(path.join(__dirname, 'views', 'register.html')); 
}); 
 
app.post('/register', (req, res) => { 
  const { fullName, email, phone, level } = req.body; 
 
  // server-side check: never trust the browser 
  if (!fullName || !email || !level) { 
    return res.status(400).send('<h1>Error</h1><p>Name, email and year are required.</p>'); 
  } 
 
  students.push({ id: students.length + 1, fullName, email, phone, level }); 
  console.log('New student:', students[students.length - 1]); 
 
  res.redirect('/students');                                // Post-Redirect-Get 
}); 
 
app.get('/students', (req, res) => { 
  // For now: the static page. In Unit 4 this becomes a dynamic EJS page 
  res.sendFile(path.join(__dirname, 'views', 'students.html')); 
}); 
 
// A JSON route so that we can SEE the data we collected 
app.get('/api/students', (req, res) => { 
  res.json(students); 
}); 
 
// ---------- 404: always last ---------- 
app.use((req, res) => { 
  res.status(404).send('<h1>404</h1><p>Page not found.</p><a href="/">Home</a>'); 
}); 
 
// ---------- Start ---------- 
app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`); 
});