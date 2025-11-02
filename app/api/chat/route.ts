import { openai } from '@ai-sdk/openai';
import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, metadata }: {
    messages: UIMessage[];
    metadata?: { model?: string; systemPrompt?: string };
  } = await req.json();

  const prompt = convertToModelMessages(messages);
  const modelName = metadata?.model || 'gpt-4o';
  const systemPrompt = metadata?.systemPrompt;

  const result = streamText({
    model: openai(modelName),
    prompt,
    system: systemPrompt,
    abortSignal: req.signal,
  });

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log('Aborted');
      }
    },
    consumeSseStream: consumeStream, // needed for correct abort handling
  });
}
