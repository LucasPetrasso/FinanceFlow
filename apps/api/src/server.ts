import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { prisma } from './config/prisma.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 3333;

// Health Check
app.get('/api/health', (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'FinanceFlow API is running',
  });
});

app.get('/api/health/db', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      status: 'ok',
      message: 'Database connection successful',
    });
  } catch (error) {
    console.error('Database connection error:', error);

    return res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
    });
  }
});

app.listen(PORT, () => {
  console.log(`FinanceFlow API running on port ${PORT}`);
});
