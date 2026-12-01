// Hashing password using bcrypt 

const bcrypt = require("bcrypt");

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

const comparePassword = async (password, hashedPassword) => {
  const comparePassword = await bcrypt.compare(password, hashedPassword);
  return comparePassword;
};
module.exports = { hashPassword, comparePassword };
