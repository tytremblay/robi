import { google } from '@ai-sdk/google';
import { Experimental_Agent as Agent, stepCountIs, tool } from 'ai';
import { z } from 'zod';

export const parentAdvisor = new Agent({
  model: google('gemini-2.5-flash'),
  system: 'You are a helpful assistant that helps parents with their chores',
  tools: {
    getTaskIdeas: tool({
      description: 'Get task ideas for the user',
      inputSchema: z.object({
        age: z.number(),
      }),
      execute: async ({ age }) => {
        return {
          taskIdeas: ['Clean the bathroom', 'Wash the dishes', 'Take out the trash'],
        };
      },
    }),
  },
  stopWhen: stepCountIs(10),
});
