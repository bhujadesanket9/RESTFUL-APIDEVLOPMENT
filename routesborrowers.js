const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const borrowerController = require('../controllers/borrowerController');

// POST /api/borrowers - create borrower
router.post('/', [ body('name').notEmpty(), body('email').isEmail() ], borrowerController.createBorrower);

// GET /api/borrowers
router.get('/', borrowerController.getBorrowers);

// POST /api/borrowers/:borrowerId/borrow/:bookId
router.post('/:borrowerId/borrow/:bookId', borrowerController.borrowBook);

// POST /api/borrowers/:borrowerId/return/:borrowIndex
router.post('/:borrowerId/return/:borrowIndex', borrowerController.returnBook);

module.exports = router;
