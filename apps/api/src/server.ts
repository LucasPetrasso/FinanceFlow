import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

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

app.listen(PORT, () => {
    console.log(`FinanceFlow API running on port ${PORT}`);
})