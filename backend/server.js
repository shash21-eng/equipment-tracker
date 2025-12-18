import express from "express";
import cors from "cors";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DATA_FILE = "./equipment.json";

// Helper function
const readData = () => {
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET all equipment
app.get("/api/equipment", (req, res) => {
  const equipment = readData();
  res.json(equipment);
});

// ADD new equipment
app.post("/api/equipment", (req, res) => {
  const equipment = readData();
  const newItem = {
    id: uuidv4(),
    ...req.body,
  };
  equipment.push(newItem);
  writeData(equipment);
  res.status(201).json(newItem);
});

// UPDATE equipment
app.put("/api/equipment/:id", (req, res) => {
  const equipment = readData();
  const index = equipment.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Equipment not found" });
  }

  equipment[index] = { ...equipment[index], ...req.body };
  writeData(equipment);
  res.json(equipment[index]);
});

// DELETE equipment
app.delete("/api/equipment/:id", (req, res) => {
  let equipment = readData();
  equipment = equipment.filter(e => e.id !== req.params.id);
  writeData(equipment);
  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
