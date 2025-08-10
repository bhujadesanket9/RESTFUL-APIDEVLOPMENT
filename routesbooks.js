const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const bookController = require('../controllers/bookController');

// @route POST /api/books
router.post(
  '/',
  [
    body('title').notEmpty(),
    body('author').notEmpty(),
    body('isbn').notEmpty(),
    body('copies').isInt({ min: 0 })
  ],
  bookController.createBook
);

// @route GET /api/books
router.get('/', bookController.getBooks);

// @route GET /api/books/:id
router.get('/:id', bookController.getBookById);

// @route PUT /api/books/:id
router.put('/:id', bookController.updateBook);

// @route DELETE /api/books/:id
router.delete('/:id', bookController.deleteBook);

module.exports = router;
