
import { openai } from '@ai-sdk/openai';
import {
  streamText,
  convertToModelMessages,
  UIMessage,
} from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    // Validate configuration
    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: 'AI service is not configured.' },
        { status: 500 }
      );
    }

    // Parse request
    let body: { messages?: UIMessage[] };

    try {
      body = await req.json();
    } catch {
      return Response.json(
        { error: 'Invalid JSON request.' },
        { status: 400 }
      );
    }

    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: 'Messages are required.' },
        { status: 400 }
      );
    }

    // Execute AI model
    const result = streamText({
      model: openai('gpt-4o'),
      messages: await convertToModelMessages(messages),

      onError({ error }) {
        console.error('AI streaming error:', error);
      },
    });

    return result.toUIMessageStreamResponse({
      onError(error) {
        console.error('Stream response error:', error);
        return 'An error occurred while generating the response.';
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);

    return Response.json(
      { error: 'Unable to process your request.' },
      { status: 500 }
    );
  }
}
