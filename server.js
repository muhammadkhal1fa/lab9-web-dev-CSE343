const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
app.use(express.json());

// Replace with your MongoDB Atlas connection string or set the MONGO_URI environment variable
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/coursesDB";

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

// Mount the courses router at /courses
app.use("/courses", courseRouter);

app.use((req, res) => {
  res.status(404).send("Page not found");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log("Press Ctrl+C to stop the server");
});
