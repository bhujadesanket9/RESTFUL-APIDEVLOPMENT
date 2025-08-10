const mongoose = require('mongoose');

const BorrowerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  borrowedBooks: [
    {
      book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
      borrowedAt: { type: Date, default: Date.now },
      returned: { type: Boolean, default: false }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Borrower', BorrowerSchema);
