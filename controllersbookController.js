const { validationResult } = require('express-validator');
const Book = require('../models/Book');

exports.createBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, author, isbn, copies, description } = req.body;
    let book = new Book({ title, author, isbn, copies, description });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ msg: 'ISBN already exists' });
    res.status(500).send('Server error');
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.updateBook = async (req, res) => {
  const { title, author, isbn, copies, description } = req.body;
  const update = { title, author, isbn, copies, description };
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ msg: 'Book not found' });
    res.json({ msg: 'Book removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
