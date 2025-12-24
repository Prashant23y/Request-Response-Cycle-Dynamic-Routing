const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());

// functions for reading/writing data
const readData = () => {
  const data = fs.readFileSync("db.json", "utf-8");
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
};

// Add a new student
app.post("/students", (req, res) => {
  try {
    const db = readData();
    const newStudent = req.body;
    if (
      !newStudent.id ||
      !newStudent.name ||
      !newStudent.course ||
      !newStudent.batch
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    db.students.push(newStudent);
    writeData(db);
    res.status(201).json(newStudent);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Fetch all students
app.get("/students", (req, res) => {
  try {
    const db = readData();
    res.status(200).json(db.students);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Fetch student by ID
app.get("/students/:id", (req, res) => {
  try {
    const db = readData();
    const student = db.students.find((s) => s.id === Number(req.params.id));
    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update student record
app.put("/students/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.students.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Student not found" });
    }
    db.students[index] = { ...db.students[index], ...req.body };
    writeData(db);
    res.status(200).json(db.students[index]);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Delete student record
app.delete("/students/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.students.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Student not found" });
    }
    const deleted = db.students.splice(index, 1);
    writeData(db);
    res.status(200).json({ message: "Student deleted", deleted });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Filter by course (partial match supported)
app.get("/students/search", (req, res) => {
  try {
    const db = readData();
    const courseQuery = req.query.course;
    if (!courseQuery) {
      return res
        .status(400)
        .json({ error: "Course query parameter is required" });
    }
    const results = db.students.filter((s) =>
      s.course.toLowerCase().includes(courseQuery.toLowerCase())
    );
    if (results.length > 0) {
      res.status(200).json(results);
    } else {
      res.status(404).json({ message: "No students found" });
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
