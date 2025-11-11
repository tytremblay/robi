import { parentAdvisor } from '@/app/agents/parentAdvisor';
import { convertToModelMessages, UIMessage } from 'ai';

// Allow streaming responses up to 30 seconds.
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = await parentAdvisor.generate({
    messages: convertToModelMessages(messages),
  });

  return result.response;
}
