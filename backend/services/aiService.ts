// this is the agent loop that talks to local Ollama
const MAX_ROUND_TRIPS = 3;

// define the tool catalog for the LLM
const tools = [
  {
    type: 'function',
    function: {
      name: 'filter_notes',
      description: 'Search the notes collection by substring match on content. Returns up to 10 matches.',
      parameters: {
        type: 'object',
        properties: { query: { type: 'string' } },
        required: ['query'],
      },
    },
  },
];

export async function runAgent({ prompt }: { prompt: string }): Promise<{ text: string }> {
  const messages: any[] = [{ role: 'user', content: prompt }];
  
  // graceful fallback to local defaults if env variables are missing
  const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
  const aiModel = process.env.AI_MODEL || 'qwen2.5:3b';

  for (let i = 0; i < MAX_ROUND_TRIPS; i++) {
    let r;
    try {
      // piece 2: Send the user prompt and the tool catalog to Ollama
      r = await fetch(`${ollamaUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: aiModel,
          messages,         
          tools,            
          stream: false,
        }),
      });
    } catch (err) {
      const fetchErr = new Error('Ollama is not reachable') as any;
      fetchErr.status = 502;
      throw fetchErr;
    }

    if (!r.ok) {
      const err = new Error('Ollama returned an error') as any;
      err.status = 502;
      throw err;
    }

    const { message } = await r.json();
    messages.push(message); // save the assistant's message to the history

    // if no tools are needed, we are done
    if (!message.tool_calls?.length) {
      return { text: message.content ?? '' };
    }

    // piece 3: dispatch each call in message.tool_calls
    for (const call of message.tool_calls ?? []) {
      const args = typeof call.function.arguments === 'string'
        ? JSON.parse(call.function.arguments)
        : call.function.arguments;
      
      // call our own filter endpoint
      const filterRes = await fetch(`http://localhost:3001/notes/filter?query=${encodeURIComponent(args.query)}`);
      const filterText = await filterRes.text();
      
      // push result back as a tool message
      messages.push({ role: 'tool', content: filterText });
    }
  }

  // piece 4: wrap up and cap safety
  const err = new Error('Agent exceeded round-trip cap') as Error & { status?: number };
  err.status = 504;
  throw err;
}