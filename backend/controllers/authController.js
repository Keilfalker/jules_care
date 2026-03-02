const { User } = require('../models');
const { generateToken, hashPassword, comparePassword } = require('../utils/auth');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (user && await comparePassword(password, user.password)) {
    res.json({ user: { id: user.id, name: user.name, role: user.role }, token: generateToken(user) });
  } else { res.status(401).json({ error: 'Invalid' }); }
};

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const user = await User.create({ name, email, password: await hashPassword(password), role });
  res.status(201).json({ user: { id: user.id, name, role }, token: generateToken(user) });
};
