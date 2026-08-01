require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helemt = require('helmet');
const expenseRoutes = require('./routes/expenseRoutes');
const incomeRoutes = require('./routes/incomeRoutes');
const aiRoutes = require('./routes/aiRoutes');
const budgetRoutes = require('./routes/budgetRoutes');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

// dotenv.config();

const app = express();

app.use(helemt());
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/income', incomeRoutes);
app.use('/api/ai', aiRoutes);
// app.use("/api/ai", require("./routes/aiRoutes"));
app.use('/api/budget', budgetRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
});
