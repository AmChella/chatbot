import type { Request, Response } from 'express';
import z from 'zod';
import ChatbotService from '../services/chatbot.services';

const chatRequestSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt cannot be empty')
    .max(1000, 'Prompt is too long'),
  conversationId: z.string().uuid(),
});

const ChatController = {
  async sendMessage(req: Request, res: Response) {
    const parseResult = chatRequestSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.format() });
    }
    try {
      const { prompt, conversationId } = req.body;
      const response = await ChatbotService.sendMessage(prompt, conversationId);

      res.json({ message: response.message });
    } catch (error) {
      res.status(500).json({ error });
    }
  },
};

export default ChatController;
