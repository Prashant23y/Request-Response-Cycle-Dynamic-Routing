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

// Add a new dish
app.post("/dishes", (req, res) => {
  try {
    const db = readData();
    const newDish = req.body;
    if (!newDish.id || !newDish.name || !newDish.price || !newDish.category) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    db.dishes.push(newDish);
    writeData(db);
    res.status(201).json(newDish);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Retrieve all dishes
app.get("/dishes", (req, res) => {
  try {
    const db = readData();
    res.status(200).json(db.dishes);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Retrieve a dish by ID
app.get("/dishes/:id", (req, res) => {
  try {
    const db = readData();
    const dish = db.dishes.find((d) => d.id === Number(req.params.id));
    if (dish) {
      res.status(200).json(dish);
    } else {
      res.status(404).json({ message: "Dish not found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update a dish by ID
app.put("/dishes/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.dishes.findIndex((d) => d.id === id);
    if (index === -1)
      return res.status(404).json({ message: "Dish not found" });
    db.dishes[index] = { ...db.dishes[index], ...req.body };
    writeData(db);
    res.status(200).json(db.dishes[index]);
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Delete a dish by ID
app.delete("/dishes/:id", (req, res) => {
  try {
    const db = readData();
    const id = Number(req.params.id);
    const index = db.dishes.findIndex((d) => d.id === id);
    if (index === -1)
      return res.status(404).json({ message: "Dish not found" });
    const deleted = db.dishes.splice(index, 1);
    writeData(db);
    res.status(200).json({ message: "Dish deleted", deleted });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Search by name (partial match)
app.get("/dishes/get", (req, res) => {
  try {
    const db = readData();
    const name = req.query.name;
    if (!name)
      return res
        .status(400)
        .json({ error: "Name query parameter is required" });
    const results = db.dishes.filter((d) =>
      d.name.toLowerCase().includes(name.toLowerCase())
    );
    if (results.length > 0) {
      res.status(200).json(results);
    } else {
      res.status(404).json({ message: "No dishes found" });
    }
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({ error: "404 Not Found" });
});

// Start server
app.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log(`Server running at http://localhost:${PORT}`);
  }
});
