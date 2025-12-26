import { Router } from 'express';
import type { Request, Response } from 'express';
import ChatController from '../controllers/chatbot.controller';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  res.send('Hello from the server!');
});

router.post('/api/chat', async (req: Request, res: Response) => {
  res.json(await ChatController.sendMessage(req, res));
});

router.get('/api/health', (req: Request, res: Response) => {
  console.info('Health check endpoint called');
  res.json({ status: 'OK' });
});

export default router;
