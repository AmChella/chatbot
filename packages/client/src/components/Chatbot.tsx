import { FaArrowUp } from 'react-icons/fa';
import { Button } from './ui/button';
import { useForm } from 'react-hook-form';
import ReactMarkdown from 'react-markdown';
import { useRef, useState, useCallback } from 'react';
import axios from 'axios';

type FormData = {
  prompt: string;
};

type ChatResponse = {
  message: string;
};

type Message = {
  content: string;
  role: 'user' | 'bot';
};

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId] = useState(() => crypto.randomUUID());
  const { register, handleSubmit, reset, formState } = useForm<FormData>();
  const onSubmit = useCallback(
    async ({ prompt }: FormData) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { content: prompt, role: 'user' },
      ]);
      reset();
      const { data } = await axios.post<ChatResponse>('/api/chat', {
        prompt,
        conversationId: conversationId,
      });
      setMessages((prevMessages) => [
        ...prevMessages,
        { content: data.message, role: 'bot' },
      ]);
    },
    [reset, conversationId]
  );
  const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onSubmit)();
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-3 mb-10">
        {messages.map((msg, index) => (
          <div
            className={`px-6 pt-3 p-3 rounded-xl ${
              msg.role === 'user'
                ? 'bg-blue-600 self-end text-white'
                : 'bg-gray-700 self-start text-white'
            }`}
            key={index}
          >
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
        className="flex flex-col gap-2 items-end border-2 p-2 rounded-3xl"
      >
        <textarea
          {...register('prompt', {
            required: true,
            validate: (data) => data.trim().length > 0,
          })}
          className="w-full border-0 focus:outline-0 resize-none"
          placeholder="Ask anything"
        />
        <Button disabled={!formState.isValid} className="rounded-full w-9 h-9">
          <FaArrowUp />
        </Button>
      </form>
    </div>
  );
};

export default Chatbot;
