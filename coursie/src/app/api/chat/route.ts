import { NextResponse } from 'next/server';
import { chatWithHistory } from '@/lib/groq';
import { getServerSession } from 'next-auth';
import { authConfig } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    // Get user session
    const session = await getServerSession(authConfig);
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { messages } = await req.json();

    // Extract system instruction from messages
    const systemMsg = messages.find((msg: { role: string }) => msg.role === 'system');
    
    // Filter out system messages for conversation history
    const conversationMessages = messages
      .filter((msg: { role: string }) => msg.role !== 'system')
      .map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      }));

    const response = await chatWithHistory(
      conversationMessages,
      systemMsg?.content
    );

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}