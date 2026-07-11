import { AgentResponse, Mission } from './types';

export const criticReview = async (mission: Mission): Promise<AgentResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        agentName: 'Critic',
        status: 'success',
        message: 'Critic reviewed changes',
        data: {
          score: 95,
          feedback: 'Looks good'
        }
      });
    }, 1000);
  });
};
