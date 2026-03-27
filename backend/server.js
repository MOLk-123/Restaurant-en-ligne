const express = require("express");
const mongoose = require("mongoose");
const config = require("config");
const cors = require("cors");
const path = require('path');


const app = express();

// Import routes
const users = require("./routes/api/users");
const dishes = require('./routes/api/dishes');
const orders = require("./routes/api/orders");
const feedbacks = require("./routes/api/feedbacks");
// Middleware
app.use(express.json());  // To parse incoming JSON requests
app.use(cors());  // To enable CORS (Cross-Origin Resource Sharing)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// MongoDB connection
const mongo_url = config.get("mongo_url");
mongoose.set('strictQuery', true); // To avoid warnings
mongoose
  .connect(mongo_url)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Use routes
app.use("/api/users", users);    // User routes
app.use('/api/dishes', dishes);  // Dish routes
app.use("/api/orders", orders);  // Orders routes
app.use("/api/feedbacks", feedbacks); 
// Set the port and start the server
const port = process.env.PORT || 3003;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
