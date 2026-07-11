import { AgentResponse, Mission } from './types';

export const builderBuild = async (mission: Mission): Promise<AgentResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        agentName: 'Builder',
        status: 'success',
        message: 'Builder finished construction',
        data: {
          structures: 2
        }
      });
    }, 1000);
  });
};
