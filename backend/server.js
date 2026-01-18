const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
  "mongodb+srv://aishaptel398_db_user:aisha18@cluster0.0hbmd8l.mongodb.net/projectdb",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.error("Mongo Error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("Project Management Backend Running");
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
