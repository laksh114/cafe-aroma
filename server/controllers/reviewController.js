const Review = require('../models/Review');

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching reviews.', error: error.message });
  }
};

const createReview = async (req, res) => {
  try {
    const { username, rating, comment } = req.body;

    if (!username || !rating || !comment) {
      return res.status(400).json({ message: 'Please provide name, rating, and feedback comment.' });
    }

    if (Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    const review = await Review.create({
      username,
      rating: Number(rating),
      comment
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error saving review.', error: error.message });
  }
};

module.exports = {
  getReviews,
  createReview
};
