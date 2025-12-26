import express from 'express';
import type { Request, Response } from 'express';
import dotev from 'dotenv';

dotev.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from the server!');
});

app.get('/api/health', (req: Request, res: Response) => {
    console.info("Health check endpoint called");
    res.json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});