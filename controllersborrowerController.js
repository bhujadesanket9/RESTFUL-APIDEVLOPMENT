const { validationResult } = require('express-validator');
const Borrower = require('../models/Borrower');
const Book = require('../models/Book');

exports.createBorrower = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { name, email } = req.body;
    const borrower = new Borrower({ name, email });
    await borrower.save();
    res.status(201).json(borrower);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ msg: 'Email already exists' });
    res.status(500).send('Server error');
  }
};

exports.getBorrowers = async (req, res) => {
  try {
    const borrowers = await Borrower.find().populate('borrowedBooks.book').sort({ createdAt: -1 });
    res.json(borrowers);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.borrowBook = async (req, res) => {
  const { borrowerId, bookId } = req.params;
  try {
    const borrower = await Borrower.findById(borrowerId);
    const book = await Book.findById(bookId);
    if (!borrower || !book) return res.status(404).json({ msg: 'Borrower or Book not found' });
    if (book.copies < 1) return res.status(400).json({ msg: 'No copies available' });

    // mark borrowed
    borrower.borrowedBooks.push({ book: book._id });
    await borrower.save();

    book.copies = book.copies - 1;
    await book.save();

    res.json({ msg: 'Book borrowed', borrower });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.returnBook = async (req, res) => {
  const { borrowerId, borrowIndex } = req.params;
  try {
    const borrower = await Borrower.findById(borrowerId).populate('borrowedBooks.book');
    if (!borrower) return res.status(404).json({ msg: 'Borrower not found' });

    const item = borrower.borrowedBooks[borrowIndex];
    if (!item) return res.status(400).json({ msg: 'Invalid borrow index' });
    if (item.returned) return res.status(400).json({ msg: 'Already returned' });

    item.returned = true;
    await borrower.save();

    // increment book copies
    const book = await Book.findById(item.book._id);
    book.copies = (book.copies || 0) + 1;
    await book.save();

    res.json({ msg: 'Book returned', borrower });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
