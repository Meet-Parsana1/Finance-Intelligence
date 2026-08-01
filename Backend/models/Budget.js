const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
      userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
      },
      monthlyBudget: {
            type: Number,
            required: true,
      },

      // ✅ NEW FIELD (VERY IMPORTANT)
      initialBudget: {
            type: Number,
            required: true,
      },

      month: {
            type: String,
            required: true,
      },

      editCount: {
            type: Number,
            default: 0,
      },

      createdAt: {
            type: Date,
            default: Date.now,
      },
});

module.exports = mongoose.model('Budget', budgetSchema);
