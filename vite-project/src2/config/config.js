const secret = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET || "7f3a9b2c-8d4e-4a6b-9c2e-d1f0a6b7c8e9";

module.exports = {
  accessTokenSecret: secret,
  JWT_SECRET: secret,
  mongoURI: process.env.MONGO_URI || "mongodb://localhost:27017/Real-time-task-tracker",
  port: process.env.PORT || 5000,
};
