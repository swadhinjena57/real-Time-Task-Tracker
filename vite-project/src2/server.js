const mongoose = require("mongoose");

// load config (compatibility)
const config = require("./config/config.js");

const app = require("./app.js");

const mongoURI = config.mongoURI || config.MONGO_URI || config.mongoUri;

mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

const port = config.port || 5000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
