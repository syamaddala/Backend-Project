const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this';
const JWT_EXPIRES = '2h';

function sign(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}
function verify(token) {
  return jwt.verify(token, JWT_SECRET);
}
module.exports = { sign, verify };
