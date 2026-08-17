const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'athletex_super_secret_jwt_key_2026_sports_platform', {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
