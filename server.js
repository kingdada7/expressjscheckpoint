// server.js
const express = require("express");
const path = require("path");
const app = express();

// Middleware to restrict access to working hours
function workingHoursOnly(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.send(`
      <h1>Closed</h1>
      <p>We are only open Mon–Fri from 09:00 to 17:00.</p>
      <a href="/">Go back</a>
    `);
  }
}

// Serve static CSS
app.use(express.static(path.join(__dirname, "public")));

// Apply working-hours middleware to all routes
app.use(workingHoursOnly);

// Routes
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <link rel="stylesheet" href="/style.css">
        <title>Home</title>
      </head>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <h1>Welcome to Our Home Page</h1>
        <p>We are open during working hours only.</p>
      </body>
    </html>
  `);
});

app.get("/services", (req, res) => {
  res.send(`
    <html>
      <head>
        <link rel="stylesheet" href="/style.css">
        <title>Our Services</title>
      </head>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <h1>Our Services</h1>
        <p>We offer awesome services for awesome people.</p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.send(`
    <html>
      <head>
        <link rel="stylesheet" href="/style.css">
        <title>Contact Us</title>
      </head>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <h1>Contact Us</h1>
        <p>Email us at: hello@example.com</p>
      </body>
    </html>
  `);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
