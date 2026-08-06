const jwt = require("jsonwebtoken");

// load config with compatibility for both ESM export default and CommonJS
const cfgMod = require("../config/config.js");
const config = cfgMod.default || cfgMod;

const verifyUser = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "Unauthorized" });

  const secret = config.JWT_SECRET || config.accessTokenSecret;
  jwt.verify(token, secret, (err, decoded) => {
    if (err) return res.status(401).json({ error: "Invalid Token" });

    req.userId = decoded.id;
    next();
  });
};

module.exports = verifyUser;
