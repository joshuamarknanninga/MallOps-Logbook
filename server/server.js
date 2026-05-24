import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import stripeRoutes from './routes/stripeRoutes.js';
import { connectDb } from './config/db.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDb(process.env.MONGO_URI);

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'MallOps API' }));
app.use('/api/stripe', stripeRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on ${port}`));
