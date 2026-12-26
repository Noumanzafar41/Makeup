const { validationResult } = require('express-validator');
const Inquiry = require('../models/Inquiry');
const Subscriber = require('../models/Subscriber');

async function submitContact(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    await Inquiry.create({
      name: req.body.name,
      email: req.body.email,
      subject: req.body.subject,
      message: req.body.message
    });

    res.status(201).json({
      message: 'Thank you. Your message has been received and we will reply soon.'
    });
  } catch (error) {
    next(error);
  }
}

async function subscribe(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = req.body.email.toLowerCase().trim();
    await Subscriber.updateOne({ email }, { email }, { upsert: true });

    res.status(201).json({
      message: 'You are on the list. Welcome to Lumière Beauty.'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { submitContact, subscribe };
