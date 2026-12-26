const express = require('express');
const { body } = require('express-validator');
const { submitContact, subscribe } = require('../controllers/contactController');

const router = express.Router();

router.post(
  '/contact',
  [
    body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 80 }),
    body('email').isEmail().withMessage('A valid email is required.'),
    body('subject').trim().notEmpty().withMessage('Subject is required.').isLength({ max: 140 }),
    body('message').trim().notEmpty().withMessage('Message is required.').isLength({ max: 2000 })
  ],
  submitContact
);

router.post(
  '/newsletter',
  [body('email').isEmail().withMessage('A valid email is required.')],
  subscribe
);

module.exports = router;
