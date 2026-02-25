const express = require("express");
const cors = require("cors");
require("dotenv").config();

const booksRoutes = require("./routes/books");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/books", booksRoutes);

app.get("/", (req, res) => {
  res.send(
    "Books CRUD API is running! Use /api/books to access the endpoints.",
  );
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
