import Groq from "groq-sdk";
import dotenv from "dotenv";
import { tavily } from "@tavily/core";
import NodeCache from "node-cache";

dotenv.config();

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const cache = new NodeCache({ stdTTL: 60 * 60 * 24 }); // 24 hours TTL


export async function generate(userMessage,threadId) {
  const baseMessages = [
    {
      role: "system",
      content: `You are a helpful assistant. Give VERY brief answers - just the essential facts. Not for specific things like weather time or something which user ask for specific thing . When you need to search the web for current information, use the webSearch function that is available to you. The function will be called automatically - do not try to format it as text. Just respond naturally and the tool will be invoked when needed.
      current date and time: ${new Date().toUTCString()}`,
    },
    // { role: "user", content: "when was iphone 17 launched" },
  ];

  const messages = cache.get(threadId)?? baseMessages;

  messages.push({ role: "user", content: userMessage });

  const MAX_ITERATIONS = 5;
  let iteration = 0;

  while (true) {

    if (iteration >= MAX_ITERATIONS) {
      return "I'm sorry, I couldn't find an answer to your question.";
    }

    iteration++;

    const completions = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0,
      messages: messages,
      tools: [
        {
          type: "function",
          function: {
            name: "webSearch",
            description:
              "Search the latest information on the web and realtime data on the internet",
            parameters: {
              // JSON Schema object
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description:
                    "The search query to perform web search on the internet",
                },
              },
              required: ["query"],
            },
          },
        },
      ],
      tool_choice: "auto",
    });

    messages.push(completions.choices[0].message);

    const toolCalls = completions.choices[0].message.tool_calls;

    if (!toolCalls) {
      cache.set(threadId, messages);
      return completions.choices[0].message.content;
    }

    for (const tool of toolCalls) {
      //   console.log("tool: ", tool);
      const functionName = tool.function.name;
      const functionParams = tool.function.arguments;

      if (functionName === "webSearch") {
        const toolResult = await webSearch(JSON.parse(functionParams));
        // console.log("toolResult: ", toolResult);

        messages.push({
          role: "tool",
          tool_call_id: tool.id,
          name: functionName,
          content: toolResult,
        });
      }
    }
  }
}

async function webSearch({ query }) {
  console.log("web search...");

  const response = await tvly.search(query);
  //   console.log("response: ", response);

  const finalResult = response.results
    .map((result) => result.content)
    .join("\n\n");

  return finalResult;
}
