import OpenAI from 'openai';
import Conversation from '../repositories/repository.conversation';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type chatResponse = {
  message: string;
  id: string;
};

const ChatbotService = {
  async sendMessage(
    prompt: string,
    conversationId: string
  ): Promise<chatResponse> {
    const response = await openai.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 100,
      previous_response_id: Conversation.getPreviousResponseId(conversationId),
    });

    Conversation.setPreviousResponseId(conversationId, response.id);

    return { message: response.output_text, id: response.id };
  },
};

export default ChatbotService;
