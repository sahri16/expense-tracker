const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields required' });

  if (await User.findOne({ email: email.toLowerCase() }))
    return res.status(400).json({ message: 'Email already used' });

  const hash = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hash });
  res.status(201).json({ message: 'Registered' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() });

  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
});

module.exports = router;