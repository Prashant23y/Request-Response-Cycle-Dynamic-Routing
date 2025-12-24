const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());

const readData = () => {
  const data = fs.readFileSync("db.json", "utf-8");
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
};

// Add a new book
app.post("/books", (req, res) => {
  try {
    const db = readData();
    const newBook = req.body;
    if (!newBook.id || !newBook.title || !newBook.author || !newBook.year) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    db.books.push(newBook);
    writeData(db);
    res.status(201).json(newBook);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Retrieve all books
app.get("/books", (req, res) => {
  try {
    const db = readData();
    res.status(200).json(db.books);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Retrieve a book by ID
app.get("/books/:id", (req, res) => {
  try {
    const db = readData();
    const book = db.books.find((b) => b.id === Number(req.params.id));
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update a book by ID
app.put("/books/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.books.findIndex((b) => b.id === id);
    if (index === -1)
      return res.status(404).json({ message: "Book not found" });
    db.books[index] = { ...db.books[index], ...req.body };
    writeData(db);
    res.status(200).json(db.books[index]);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Delete a book by ID
app.delete("/books/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.books.findIndex((b) => b.id === id);
    if (index === -1)
      return res.status(404).json({ message: "Book not found" });
    const deleted = db.books.splice(index, 1);
    writeData(db);
    res.status(200).json({ message: "Book deleted", deleted });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// search with title name
app.get("/books/search", (req, res) => {
  try {
    const db = readData();
    const { author, title } = req.query;

    if (!author && !title) {
      return res
        .status(400)
        .json({ error: "Please provide author or title query parameter" });
    }

    let results = db.books;

    if (author) {
      results = results.filter((b) =>
        b.author.toLowerCase().includes(author.toLowerCase())
      );
    }

    if (title) {
      results = results.filter((b) =>
        b.title.toLowerCase().includes(title.toLowerCase())
      );
    }

    if (results.length > 0) {
      res.status(200).json(results);
    } else {
      res.status(404).json({ message: "No books found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({ error: "404 Not Found" });
});

// Start the server
app.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log(`Server running at http://localhost:${PORT}`);
  }
});
