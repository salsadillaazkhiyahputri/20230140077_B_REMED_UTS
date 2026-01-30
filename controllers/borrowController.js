const { Book, BorrowLog } = require("../models");

exports.borrowBook = async (req, res) => {
  const userId = req.headers["x-user-id"];
  const { bookId, latitude, longitude } = req.body;

  if (!userId)
    return res.status(400).json({ message: "x-user-id required" });

  const book = await Book.findByPk(bookId);
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (book.stock <= 0)
    return res.status(400).json({ message: "Stock not available" });

  book.stock -= 1;
  await book.save();

  const log = await BorrowLog.create({
    userId,
    bookId,
    latitude,
    longitude
  });

  res.json({
    message: "Book borrowed successfully",
    data: log
  });
};
