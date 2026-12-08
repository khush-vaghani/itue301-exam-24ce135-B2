const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');

const safeCustomer = (customer) => {
  const data = customer.toJSON();
  delete data.password;
  return data;
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim() || typeof password !== 'string' || password.length === 0) {
      return res.status(400).json({ success: false, message: 'name, email and password are required' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const customer = await Customer.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: passwordHash,
      phone,
      role: 'customer',
    });

    return res.status(201).json({ success: true, data: safeCustomer(customer) });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ success: false, message: 'email and password are required' });
    }

    const customer = await Customer.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: customer._id.toString(), role: customer.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
    );

    return res.status(200).json({
      success: true,
      data: { token, customer: safeCustomer(customer) },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { register, login };
