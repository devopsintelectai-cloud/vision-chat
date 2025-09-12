import { ChatPayload } from '../types';

export const sendChatMessage = async (payload: ChatPayload, webhookUrl: string): Promise<any> => {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error('Erro na resposta do servidor: ' + response.statusText);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro no chat:', error);
    throw error;
  }
};