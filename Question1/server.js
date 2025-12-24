const express = require("express");
const app = express();
const PORT = 3000;

// Home route
app.get("/home", (req, res) => {
  res.status(200).send("<h1>Welcome to Home Page</h1>");
});

// About Us route
app.get("/aboutus", (req, res) => {
  res.status(200).json({ message: "Welcome to About Us" });
});

// Contact Us route
app.get("/contactus", (req, res) => {
  const contactDetails = {
    email: "contact@masai.com",
    phone: "+91-9999999999",
    address: "123, Masai Street, Bengaluru",
  };
  res.status(200).json(contactDetails);
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

// Start the server
app.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log(`Server is running on http://localhost:${PORT}`);
  }
});
 