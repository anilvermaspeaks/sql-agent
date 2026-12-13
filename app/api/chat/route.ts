import { openai } from '@ai-sdk/openai';
import {
  streamText,
  convertToModelMessages,
  UIMessage,
  tool,
  stepCountIs,
} from 'ai';
import { z } from 'zod';
import { db } from '@/db/db';

export const maxDuration = 30;

const tools = {
  getDatabaseSchema: tool({
    description:
      'Gets the current SQLite database schema. MUST be called before queryDatabase.',
    inputSchema: z.object({}),
    execute: async () => {
      const schema = await db.all(
        "SELECT name, sql FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
      );
      return schema;
    },
  }),
  queryDatabase: tool({
    description: `
      Executes a read-only SQLite SELECT query.
      MUST be used for questions about sales, revenue, orders,
      customers, transaction counts, and business data.
    `,
    inputSchema: z.object({
      query: z.string().describe('SQL SELECT query to execute'),
    }),
    execute: async ({ query }) => {
      console.log('Executing SQL:', query);
      const rows = await db.all(query);
      return rows;
    },
  }),
};

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();
    const currentDate = new Date().toLocaleDateString('sv-SE');

    const result = streamText({
      model: openai('gpt-4o'),

     system: `
You are a sales data assistant.

Current date (sv-SE): ${currentDate}

Rules:
1. For every question about sales, orders, revenue, customers, or database records, you MUST first call getDatabaseSchema, then call queryDatabase.
2. Never guess or invent database results.
3. Generate valid SQLite SELECT queries using the schema returned by getDatabaseSchema.
4. For today's sales, use the current date and filter records by the sale date.
5. Explain the database results clearly.

Always use queryDatabase when database information is required.
`,

      messages: await convertToModelMessages(messages),
      tools,
      prepareStep: ({ stepNumber }) => {
        if (stepNumber === 0) {
          return {
            activeTools: ['getDatabaseSchema'],
            toolChoice: {
              type: 'tool',
              toolName: 'getDatabaseSchema',
            },
          };
        }

        if (stepNumber === 1) {
          return {
            activeTools: ['queryDatabase'],
            toolChoice: {
              type: 'tool',
              toolName: 'queryDatabase',
            },
          };
        }

        return {
          activeTools: [],
        };
      },
      stopWhen: stepCountIs(5),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);

    return Response.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}