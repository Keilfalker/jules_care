const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (user) => jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
const hashPassword = async (p) => await bcrypt.hash(p, 10);
const comparePassword = async (p, h) => await bcrypt.compare(p, h);

module.exports = { generateToken, hashPassword, comparePassword };
