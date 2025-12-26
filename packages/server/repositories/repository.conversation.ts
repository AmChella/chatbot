const conversations = new Map<string, string>();

const Conversation = {
  getPreviousResponseId: (id: string): string | undefined => {
    return conversations.get(id);
  },
  setPreviousResponseId: (id: string, responseId: string): void => {
    conversations.set(id, responseId);
  },
};

export default Conversation;
